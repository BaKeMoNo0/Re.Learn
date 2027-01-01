import { getAppearanceKey, targets } from "../appearance/targets";
import { createBlankPage, type SavedFolio } from "../storage/savedFolio";

/*
    Une page est soit ouverte dans Folio (pages), soit rangée dans un cours (filedPages).
    Rangée, elle reste jointe à au moins une étape : sinon, plus rien ne permettrait de la retrouver.
*/

export function isAttached(folio: SavedFolio, pageId: string) {
    return folio.attachments.some((attachment) => attachment.pageId === pageId);
}

/** Retire des pages de la navigation. La page qui suit prend la place de la page active. */
function closePages(folio: SavedFolio, pageIds: string[]): SavedFolio {
    const isKept = ({ id }: { id: string }) => !pageIds.includes(id);
    const kept = folio.pages.filter(isKept);
    const pages = kept.length > 0 ? kept : [createBlankPage()]; // Folio a toujours une page ouverte.

    if (pages.some(({ id }) => id === folio.activePageId)) return { ...folio, pages };

    const activeIndex = folio.pages.findIndex(({ id }) => id === folio.activePageId);
    const keptBefore = folio.pages.slice(0, activeIndex).filter(isKept).length;

    return { ...folio, pages, activePageId: pages[Math.min(keptBefore, pages.length - 1)].id };
}

export function deletePages(folio: SavedFolio, pageIds: string[]): SavedFolio {
    const appearances = { ...folio.appearances };
    pageIds.forEach((id) => delete appearances[getAppearanceKey(targets.sheet(id))]);

    return {
        ...closePages(folio, pageIds),
        filedPages: folio.filedPages.filter(({ id }) => !pageIds.includes(id)),
        appearances,
        attachments: folio.attachments.filter(({ pageId }) => !pageIds.includes(pageId)),
    };
}

/** Range dans leurs cours les pages qui y sont jointes. Les autres restent ouvertes. */
export function filePages(folio: SavedFolio, pageIds: string[]): SavedFolio {
    const filed = folio.pages.filter(({ id }) => pageIds.includes(id) && isAttached(folio, id));

    return {
        ...closePages(folio, filed.map(({ id }) => id)),
        filedPages: [...folio.filedPages, ...filed],
    };
}

/** Vide Folio de ces pages : celles d'un cours y restent lisibles, les autres sont supprimées. */
export function clearPages(folio: SavedFolio, pageIds: string[]): SavedFolio {
    return deletePages(
        filePages(folio, pageIds),
        pageIds.filter((id) => !isAttached(folio, id))
    );
}

/** Ramène dans la navigation une page rangée. Sans effet si elle est déjà ouverte. */
function reopenPage(folio: SavedFolio, pageId: string): SavedFolio {
    const page = folio.filedPages.find(({ id }) => id === pageId);

    if (!page) return folio;

    return {
        ...folio,
        pages: [...folio.pages, page],
        filedPages: folio.filedPages.filter(({ id }) => id !== pageId),
    };
}

/** Affiche une page dans Folio, où qu'elle soit. */
export function openPage(folio: SavedFolio, pageId: string): SavedFolio {
    return { ...reopenPage(folio, pageId), activePageId: pageId };
}

/** Une page rangée qui n'est plus jointe à aucune étape revient dans Folio. */
export function reopenIfDetached(folio: SavedFolio, pageId: string): SavedFolio {
    return isAttached(folio, pageId) ? folio : reopenPage(folio, pageId);
}
