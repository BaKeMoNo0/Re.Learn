"use client";

import type { Page, PageUpdate } from "./page.types";
import { useSheetEditor } from "../sheet/useSheetEditor";
import SheetEditor from "../sheet/SheetEditor";
import PageNavigation from "./PageNavigation";
import type { Appearance } from "../appearance/appearance.types";

type PageWorkspaceProps = {
    page: Page;
    zoom: number;
    sheetAppearance: Appearance;
    navigationAppearance: Appearance;
    isCustomizing: boolean;
    currentPage: number;
    totalPages: number;
    onPrevious: () => void;
    onNext: () => void;
    onCreate: () => void;
    attachmentCount: number;
    onDelete: () => void;
    onPageChange: (pageId: string, updates: PageUpdate) => void;
};

export default function PageWorkspace({ 
    page,
    zoom,
    sheetAppearance,
    navigationAppearance,
    isCustomizing,
    currentPage,
    totalPages,
    onPrevious,
    onNext,
    onCreate,
    attachmentCount,
    onDelete,
    onPageChange,
}: PageWorkspaceProps) {

    const editor = useSheetEditor({
        format: page.format,
        content: page.content,
        appearance: sheetAppearance,
        onPageUpdate: (updates) => onPageChange(page.id, updates),
    });

    return (
        <div className="my-auto flex w-full flex-col items-center gap-4 shrink-0">

            <SheetEditor
                pageId={page.id}
                editor={editor}
                zoom={zoom}
                appearance={sheetAppearance}
            />

            <PageNavigation
                currentPage={currentPage}
                totalPages={totalPages}
                onPrevious={onPrevious}
                onNext={onNext}
                onCreate={onCreate}
                isBlank={page.content.trim() === ""}
                attachmentCount={attachmentCount}
                onDelete={onDelete}
                format={editor.format}
                onFormatChange={editor.requestFormatChange}
                isCustomizing={isCustomizing}
                appearance={navigationAppearance}
            />
        </div>
    );
}