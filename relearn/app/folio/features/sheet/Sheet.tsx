"use client";

import type { Appearance } from "../appearance/appearance.types";
import { getBackgroundStyle, getTextStyle } from "../appearance/appearance.utils";
import { targets } from "../appearance/targets";
import { selectionAttributes } from "../editor/selection/selection.dom";
import { formats } from "./formats";
import type { SheetFormat } from "./formats";

type SheetProps = {
    pageId: string;
    format: SheetFormat;
    zoom: number;
    appearance: Appearance;
    content: string;
    previewFormat: SheetFormat | null;
    onContentChange: (content: string) => void;
};

export default function Sheet({ pageId, format, zoom, appearance, content, previewFormat, onContentChange }: SheetProps) {

    const currentFormat = formats[format];
    const preview = previewFormat ? formats[previewFormat] : null;

    const backgroundStyle = getBackgroundStyle(
        appearance.colors.background
    );

    return (
        <div
            {...selectionAttributes(targets.sheet(pageId), "shape")}
            style={{
                width: currentFormat.width,
                height: currentFormat.height * (zoom / 100),
                flexShrink: 0,
                position: "relative",
            }}
        >
            <div 
                style={{
                    ...backgroundStyle,
                    color: appearance.colors.color,
                    borderColor: appearance.colors.borderColor,
                    
                    width: currentFormat.width,
                    height: currentFormat.height,
                    
                    padding: appearance.layout.padding,
                    borderRadius: appearance.layout.borderRadius,

                    transform: `scale(${zoom / 100})`,
                    transformOrigin: "top center",
                }}
                className="box-border absolute top-0 left-0
                       overflow-hidden border border-dashed
                        shadow-sm"
            >
                <textarea
                    value={content}
                    onChange={(event) => onContentChange(event.currentTarget.value)}
                    placeholder="Ecrire ici..."
                    style={{
                        ...getTextStyle(appearance.typography),
                        color: appearance.colors.color,
                    }}
                    className="relative z-0 block box-border h-full w-full 
                            resize-none overflow-hidden border-none 
                            bg-transparent outline-none placeholder:text-[#b5b5a3]"
                />

                {preview && (
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute z-10
                                border-2 border-dotted border-[#777b5b]"
                        style={{
                            top: 0,
                            left: 0,
                            width: preview.width,
                            height: preview.height,
                            boxSizing: "border-box",
                        }}
                    />
                )}
            </div>
            
        </div>
    );
}