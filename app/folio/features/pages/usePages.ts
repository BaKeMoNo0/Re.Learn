"use client";

import { useCallback } from "react";
import type { Page, PageUpdate } from "./page.types";
import useSavedFolio, { updateFolio } from "../storage/useSavedFolio";

function setActivePageId(activePageId: string) {
    updateFolio((folio) => ({ ...folio, activePageId }));
}

export default function usePages() {
    const { pages, activePageId } = useSavedFolio();

    const activePageIndex = pages.findIndex(
        (page) => page.id === activePageId
    );

    const activePage = pages[activePageIndex];

    function createPage() {
        const newPage: Page = {
            id: crypto.randomUUID(),
            title: `Page ${pages.length + 1}`,
            content: "",
            format: activePage.format
        };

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
        createPage,
        updatePage,
        goToPreviousPage,
        goToNextPage,
    };
}