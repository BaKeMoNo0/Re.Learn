"use client";

import { useCallback, useState } from "react";
import type { Page, PageUpdate } from "./page.types";
import type { SheetFormat } from "../sheet/formats";

export default function usePages(
    initialFormat: SheetFormat
) {
    // Identifiant fixe pour la première page : une valeur aléatoire
    // serait différente entre le rendu serveur et le navigateur.
    const [pages, setPages] = useState<Page[]>(() => [
        { id: "page-1", title: "Page 1", content: "", format: initialFormat },
    ]);
    const [activePageId, setActivePageId] = useState(pages[0].id);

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

        setPages((currentPages) => [...currentPages, newPage]);
        setActivePageId(newPage.id);
    }

    const updatePage = useCallback(
        (pageId: string, updates: PageUpdate) => {
            setPages((currentPages) =>
                currentPages.map((page) =>
                    page.id === pageId
                        ? { ...page, ...updates }
                        : page
                )
            );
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