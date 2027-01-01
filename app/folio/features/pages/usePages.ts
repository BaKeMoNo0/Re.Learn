"use client";

import { useCallback } from "react";
import type { Page, PageUpdate } from "./page.types";
import { getAppearanceKey, targets } from "../appearance/targets";
import useSavedFolio, { updateFolio } from "../storage/useSavedFolio";

export function setActivePageId(activePageId: string) {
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

    /** La page suivante prend sa place, ou la précédente si c'était la dernière. */
    function deleteActivePage() {
        if (pages.length === 1) return;

        updateFolio((folio) => {
            const remaining = folio.pages.filter((page) => page.id !== activePageId);
            const nextIndex = Math.min(activePageIndex, remaining.length - 1);

            const appearances = { ...folio.appearances };
            delete appearances[getAppearanceKey(targets.sheet(activePageId))];

            return {
                ...folio,
                pages: remaining,
                activePageId: remaining[nextIndex].id,
                appearances,
                attachments: folio.attachments.filter(({ pageId }) => pageId !== activePageId),
            };
        });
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