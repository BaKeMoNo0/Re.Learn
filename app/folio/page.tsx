"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";

import FolioControls from "./controls/FolioControls";
import { getBackgroundStyle } from "./features/appearance/appearance.utils";
import { targets } from "./features/appearance/targets";
import useFolioAppearance from "./features/appearance/useFolioAppearance";
import useEditorController from "./features/editor/controller/useEditorController";
import { findSelection, selectionAttributes } from "./features/editor/selection/selection.dom";
import PageWorkspace from "./features/pages/PageWorkspace";
import usePages from "./features/pages/usePages";
import { useIsFolioLoaded } from "./features/storage/useSavedFolio";
import ToolbarManager from "./features/toolbar/ToolbarManager";
import useToolbars from "./features/toolbar/useToolbars";
import useZoom from "./features/zoom/useZoom";
import Zoom from "./features/zoom/Zoom";

export default function Folio() {
    const containerRef = useRef<HTMLDivElement>(null);

    const isLoaded = useIsFolioLoaded();
    const zoom = useZoom();
    const toolbars = useToolbars();
    const editor = useEditorController();

    const {
        pages,
        activePage,
        activePageIndex,
        attachmentCount,
        createPage,
        updatePage,
        deleteActivePage,
        goToPreviousPage,
        goToNextPage,
    } = usePages();

    const { getAppearance, edited } = useFolioAppearance({
        activePageId: activePage.id,
        mode: editor.mode,
        selection: editor.selection,
    });

    const folioAppearance = getAppearance(targets.folio);

    function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
        if (!editor.isCustomizing) return;

        const selection = findSelection(event.target as Element, event.currentTarget);
        if (selection) editor.select(selection);
    }

    return (
        <div
            ref={containerRef}
            {...selectionAttributes(targets.folio, "container")}
            style={{
                ...getBackgroundStyle(folioAppearance.colors.background),
                color: folioAppearance.colors.color,
                fontFamily: folioAppearance.typography.fontFamily,
            }}
            // Caché avant la lecture de la sauvegarde, pour ne pas montrer une page vierge.
            className={`min-h-0 flex-1 overflow-auto flex flex-col items-center justify-start gap-4 p-4 ${
                isLoaded ? "" : "invisible"
            }`}
            onPointerDown={handlePointerDown}
        >
            <Zoom zoom={zoom} />

            {edited && (
                <ToolbarManager
                    edited={edited}
                    getAppearance={getAppearance}
                    resetKey={toolbars.resetKey}
                    visible={toolbars.visible}
                />
            )}

            <div className="my-auto flex flex-col items-center gap-4 shrink-0">
                <PageWorkspace
                    key={activePage.id}
                    page={activePage}
                    sheetAppearance={getAppearance(targets.sheet(activePage.id))}
                    navigationAppearance={getAppearance(targets.pageNavigation)}
                    isCustomizing={editor.isCustomizing}
                    zoom={zoom}
                    currentPage={activePageIndex}
                    totalPages={pages.length}
                    onPrevious={goToPreviousPage}
                    onNext={goToNextPage}
                    onCreate={createPage}
                    attachmentCount={attachmentCount}
                    onDelete={deleteActivePage}
                    onPageChange={updatePage}
                />
            </div>

            <FolioControls
                containerRef={containerRef}
                isCustomizing={editor.isCustomizing}
                onToggleCustomization={editor.toggleCustomization}
                areToolbarsVisible={toolbars.visible}
                onToggleToolbars={toolbars.toggleVisible}
                onResetToolbars={toolbars.resetPositions}
            />
        </div>
    );
}
