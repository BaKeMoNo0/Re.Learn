import { getAppearanceKey, targets } from "../appearance/targets";
import { getFirstLine } from "../pages/page.utils";
import type { Page } from "../pages/page.types";
import { isAttached } from "../pages/pageMoves";
import type { SavedFolio } from "../storage/savedFolio";

const isBlank = (page: Page) => page.content.trim() === "";

/** Les pages à télécharger pour tout garder : ouvertes ou rangées, mais pas vierges. */
export function getWrittenPages(folio: SavedFolio) {
    return [...folio.pages, ...folio.filedPages].filter((page) => !isBlank(page));
}

/**
 * Un fichier est une sauvegarde réduite à quelques pages, avec leur apparence et
 * leurs étapes. readSavedFolio sait donc le relire, et réparer ce qui est abîmé.
 */
export function createFolioFile(folio: SavedFolio, pageIds: string[]) {
    const isIncluded = ({ id }: Page) => pageIds.includes(id);

    const file: SavedFolio = {
        version: folio.version,
        pages: folio.pages.filter(isIncluded),
        filedPages: folio.filedPages.filter(isIncluded),
        activePageId: pageIds[0],
        appearances: Object.fromEntries(
            pageIds
                .map((id) => getAppearanceKey(targets.sheet(id)))
                .filter((key) => key in folio.appearances)
                .map((key) => [key, folio.appearances[key]])
        ),
        attachments: folio.attachments.filter(({ pageId }) => pageIds.includes(pageId)),
    };

    return JSON.stringify(file, null, 2);
}

/** « Le métier Jacquard » devient « le-metier-jacquard ». */
export function getFileName(page: Page) {
    const name = getFirstLine(page.content)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // les accents, séparés des lettres par NFD
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 40)
        .replace(/^-|-$/g, "");

    return name || "page";
}

/** Ajoute les pages d'un fichier à Folio, sans jamais remplacer une page existante. */
export function importPages(folio: SavedFolio, file: SavedFolio) {
    const existing = new Map([...folio.pages, ...folio.filedPages].map((page) => [page.id, page]));
    const newIds = new Map<string, string>();

    function add(pages: Page[]) {
        return pages.flatMap((page) => {
            const current = existing.get(page.id);

            if (isBlank(page) || (current?.content === page.content && current.format === page.format)) return [];

            // Même identifiant mais contenu différent : on garde les deux versions.
            const id = current ? crypto.randomUUID() : page.id;
            newIds.set(page.id, id);

            return [{ ...page, id }];
        });
    }

    const opened = add(file.pages);
    const filed = add(file.filedPages);

    const appearances = { ...folio.appearances };
    newIds.forEach((id, idInFile) => {
        const appearance = file.appearances[getAppearanceKey(targets.sheet(idInFile))];

        if (appearance) appearances[getAppearanceKey(targets.sheet(id))] = appearance;
    });

    // La page vierge d'un Folio vide laisse sa place aux pages importées.
    const isEmpty = folio.pages.every((page) => isBlank(page) && !isAttached(folio, page.id));

    return {
        addedCount: newIds.size,
        folio: {
            ...folio,
            pages: isEmpty && opened.length > 0 ? opened : [...folio.pages, ...opened],
            filedPages: [...folio.filedPages, ...filed],
            activePageId: opened[0]?.id ?? folio.activePageId,
            appearances,
            attachments: [
                ...folio.attachments,
                ...file.attachments.flatMap((attachment) => {
                    const pageId = newIds.get(attachment.pageId);

                    return pageId ? [{ ...attachment, pageId }] : [];
                }),
            ],
        } satisfies SavedFolio,
    };
}
