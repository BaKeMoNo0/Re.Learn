
"use client";

import Sheet from "./Sheet";
import FormatChangeDialog from "./FormatChangeDialog";
import type { useSheetEditor } from "./useSheetEditor";
import type { Appearance } from "../appearance/appearance.types";

type Editor = ReturnType<typeof useSheetEditor>;

type Props = {
    pageId: string;
    zoom: number;
    editor: Editor;
    appearance: Appearance;
};

export default function SheetEditor({pageId, zoom, editor, appearance}: Props) {

    return (
        <div className="flex flex-col items-center gap-4">

            <Sheet
                pageId={pageId}
                format={editor.format}
                zoom={zoom}
                appearance={appearance}
                content={editor.content}
                previewFormat={editor.previewFormat}
                onContentChange={editor.updateContent}
            />

            {editor.previewFormat && (
                <div className="flex flex-col items-center gap-2">
                    <p className="text-sm text-[#777b5b]">
                        Ajuste le texte pour qu&apos;il tienne dans{" "}
                        {editor.previewFormat}.
                    </p>

                    <button
                        type="button"
                        disabled={!editor.canApplyPreview()}
                        onClick={editor.applyPreviewFormat}
                        className="rounded-lg bg-[#777b5b] px-4 py-2
                                   text-white disabled:cursor-not-allowed
                                   disabled:opacity-40"
                    >
                        Appliquer le format {editor.previewFormat}
                    </button>

                    <button
                        type="button"
                        onClick={editor.cancelPreview}
                        className="text-sm text-[#454536] underline"
                    >
                        Annuler le changement de format
                    </button>
                </div>
            )}

            {editor.pendingFormat && (
                <FormatChangeDialog
                    fromFormat={editor.format}
                    toFormat={editor.pendingFormat}
                    onCancel={editor.cancelFormatChange}
                    onEdit={editor.editContentForNewFormat}
                    onDelete={editor.deleteExcessAndApply}
                />
            )}
        </div>
    );
}
