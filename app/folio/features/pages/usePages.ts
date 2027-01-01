"use client";

import { useCallback } from "react";
import type { PageUpdate } from "./page.types";
import { deletePages } from "./pageMoves";
import { createBlankPage } from "../storage/savedFolio";
import useSavedFolio, { updateFolio } from "../storage/useSavedFolio";

function setActivePageId(activePageId: string) {
    updateFolio((folio) => ({ ...folio, activePageId }));
}

export default function usePages() {
    const { pages, activePageId, attachments } = useSavedFolio();

    const activePageIndex = pages.findIndex(
        (page) => page.id === activePageId
    );

    const activePage = pages[activePageIndex];
    const attachmentCount = attachments.filter(({ pageId }) => pageId === activePageId).length;

    function createPage() {
        const newPage = createBlankPage(activePage.format);

        updateFolio((folio) => ({
            ...folio,
            pages: [...folio.pages, newPage],
            activePageId: newPage.id,
        }));
    }

    const updatePage = useCallback(
        (pageId: string, updates: PageUpdate) => {
            updateFolio((folio) => ({
                ...folio,
                pages: folio.pages.map((page) =>
                    page.id === pageId
                        ? { ...page, ...updates }
                        : page
                ),
            }));
        },
        []
    );

    function deleteActivePage() {
        updateFolio((folio) => deletePages(folio, [folio.activePageId]));
    }

    function goToPreviousPage() {
        if (activePageIndex > 0) {
            setActivePageId(pages[activePageIndex - 1].id);
        }
    }

    function goToNextPage() {
        if (activePageIndex < pages.length - 1) {
            setActivePageId(pages[activePageIndex + 1].id);
        }
    }

    return {
        pages,
        activePage,
        activePageIndex,
        attachmentCount,
        createPage,
        updatePage,
        deleteActivePage,
        goToPreviousPage,
        goToNextPage,
    };
}