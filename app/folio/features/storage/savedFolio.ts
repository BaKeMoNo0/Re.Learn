import type { Appearance } from "../appearance/appearance.types";
import { appearanceDefinitions, isAppearanceScope } from "../appearance/definitions";
import type { Attachment } from "../attachments/attachment.types";
import type { Page } from "../pages/page.types";
import { formats, type SheetFormat } from "../sheet/formats";

/** Tout ce qui est conservé d'une visite à l'autre. */
export type SavedFolio = {
    /** À augmenter si ce type change, pour reconnaître les anciennes sauvegardes. */
    version: 1;
    /** Pages ouvertes dans Folio. Il y en a toujours au moins une. */
    pages: Page[];
    /** Pages rangées dans un cours : lisibles dans leurs étapes, mais absentes de Folio. */
    filedPages: Page[];
    activePageId: string;
    /** Uniquement les apparences modifiées, par cible ("scope:id"). */
    appearances: Record<string, Appearance>;
    /** Pages jointes à des étapes de cours. */
    attachments: Attachment[];
};

/** Ce qu'on relit d'une sauvegarde ou d'un fichier, où aucune page n'est forcément ouverte. */
export type FolioContent = Pick<SavedFolio, "pages" | "filedPages" | "appearances" | "attachments"> & {
    /** À vérifier : la page a pu disparaître. */
    activePageId: unknown;
};

// Identifiant fixe pour la première page : une valeur aléatoire
// serait différente entre le rendu serveur et le navigateur.
export const initialFolio: SavedFolio = {
    version: 1,
    pages: [{ id: "page-1", title: "Page 1", content: "", format: "A6" }],
    filedPages: [],
    activePageId: "page-1",
    appearances: {},
    attachments: [],
};

export function createBlankPage(format: SheetFormat = "A6"): Page {
    return { id: crypto.randomUUID(), title: "Page", content: "", format };
}

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFormat(value: unknown): value is SheetFormat {
    return typeof value === "string" && Object.hasOwn(formats, value);
}

/** Sans identifiant ni texte, il n'y a rien à sauver : la page est ignorée. */
function readPage(saved: unknown): Page | null {
    if (!isObject(saved)) return null;

    const { id, title, content, format } = saved;

    if (typeof id !== "string" || typeof content !== "string") return null;

    return {
        id,
        title: typeof title === "string" ? title : "Page",
        content,
        // À défaut, le plus grand format : c'est celui qui cache le moins de texte.
        format: isFormat(format) ? format : "A4",
    };
}

function readPages(saved: unknown): Page[] {
    return Array.isArray(saved) ? saved.map(readPage).filter((page) => page !== null) : [];
}

/** Parcourt le modèle et garde les valeurs enregistrées du même type, sinon celles du modèle. */
function completeWith<T>(model: T, saved: unknown): T {
    if (isObject(model)) {
        const source = isObject(saved) ? saved : {};

        return Object.fromEntries(
            Object.entries(model).map(([key, value]) => [key, completeWith(value, source[key])])
        ) as T;
    }

    // Seule l'image de fond vaut null par défaut. Renseignée, c'est une adresse.
    const expectedType = model === null ? "string" : typeof model;

    return typeof saved === expectedType ? (saved as T) : model;
}

function readAppearances(saved: unknown): SavedFolio["appearances"] {
    if (!isObject(saved)) return {};

    return Object.fromEntries(
        Object.entries(saved).flatMap(([key, appearance]) => {
            const scope = key.split(":")[0];

            return isAppearanceScope(scope)
                ? [[key, completeWith(appearanceDefinitions[scope].defaults, appearance)]]
                : [];
        })
    );
}

/** Un lien vers une page disparue est ignoré. */
function readAttachments(saved: unknown, pages: Page[]): Attachment[] {
    if (!Array.isArray(saved)) return [];

    return saved.filter(isObject).flatMap(({ courseId, stepId, pageId }) =>
        typeof courseId === "string" && typeof stepId === "string" && typeof pageId === "string"
            && pages.some(({ id }) => id === pageId)
            ? [{ courseId, stepId, pageId }]
            : []
    );
}

/**
 * Relit une sauvegarde ou un fichier en réparant ce qui peut l'être : une page ou une
 * couleur abîmée ne doit pas faire perdre le reste. Renvoie null s'il n'y a rien à récupérer.
 */
export function readFolioContent(raw: string): FolioContent | null {
    let saved: unknown;

    try {
        saved = JSON.parse(raw);
    } catch {
        return null;
    }

    if (!isObject(saved) || saved.version !== initialFolio.version) return null;

    const opened = readPages(saved.pages);
    const filed = readPages(saved.filedPages).filter(({ id }) => opened.every((page) => page.id !== id));

    if (opened.length + filed.length === 0) return null;

    const attachments = readAttachments(saved.attachments, [...opened, ...filed]);
    const isAttached = ({ id }: Page) => attachments.some(({ pageId }) => pageId === id);

    // Rangée sans être jointe à une étape, une page serait introuvable : elle revient dans Folio.
    return {
        pages: [...opened, ...filed.filter((page) => !isAttached(page))],
        filedPages: filed.filter(isAttached),
        activePageId: saved.activePageId,
        appearances: readAppearances(saved.appearances),
        attachments,
    };
}

/** Relit Folio. Renvoie null s'il n'y a rien à récupérer : il repart alors d'une page vierge. */
export function readSavedFolio(raw: string | null): SavedFolio | null {
    const content = raw === null ? null : readFolioContent(raw);

    if (!content) return null;

    // À part de readFolioContent : Next interdit les identifiants aléatoires pendant le
    // build, où les cours relisent leurs fiches publiées.
    const pages = content.pages.length > 0 ? content.pages : [createBlankPage()];
    const activePage = pages.find(({ id }) => id === content.activePageId) ?? pages[0];

    return { ...content, version: initialFolio.version, pages, activePageId: activePage.id };
}
