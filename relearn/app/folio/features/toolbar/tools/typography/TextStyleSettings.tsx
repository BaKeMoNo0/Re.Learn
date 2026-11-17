"use client";

import type { TypographyStyle, AppearanceCapabilities } from "../../../appearance/appearance.types";

type TextStyleSettingsProps = {
    typography: TypographyStyle;
    capabilities: AppearanceCapabilities["typography"]
    onChange: (typography: TypographyStyle) => void;
};

export default function TextStyleSettings({
    typography,
    capabilities,
    onChange,
}: TextStyleSettingsProps) {
    const update = <K extends keyof TypographyStyle>(
        property: K,
        value: TypographyStyle[K]
    ) => {
        onChange({
            ...typography,
            [property]: value,
        });
    };

    return (
        <div className="flex flex-col gap-4">
            {/* Police */}
            {capabilities.fontFamily && (
                <label className="flex flex-col gap-1">
                    <span className="text-sm">Police</span>

                    <select
                        value={typography.fontFamily}
                        onChange={(event) =>
                            update("fontFamily", event.target.value)
                        }
                        className="rounded border border-[#a7a78a] bg-[#ffffe3] p-2"
                    >
                        <option value="Arial">Arial</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Verdana">Verdana</option>
                        <option value="Times New Roman">Times New Roman</option>
                        <option value="Courier New">Courier New</option>
                    </select>
                </label>
            )}

            {/* Taille */}
            {capabilities.fontSize.enabled && (
                <label className="flex flex-col gap-1">
                    <span className="text-sm">Taille : {typography.fontSize}px</span>

                    <input
                        type="range"
                        min={capabilities.fontSize.min}
                        max={capabilities.fontSize.max}
                        step={capabilities.fontSize.step}
                        value={typography.fontSize}
                        onChange={(event) =>
                            update("fontSize", Number(event.target.value))
                        }
                    />
                </label>
            )}

            {/* Graisse */}
            {capabilities.fontWeight && (
                <label className="flex flex-col gap-1">
                    <span className="text-sm">Graisse</span>

                    <select
                        value={typography.fontWeight}
                        onChange={(event) =>
                            update("fontWeight", Number(event.target.value))
                        }
                        className="rounded border border-[#a7a78a] bg-[#ffffe3] p-2"
                    >
                        <option value={300}>Light</option>
                        <option value={400}>Normal</option>
                        <option value={500}>Medium</option>
                        <option value={600}>Semi-bold</option>
                        <option value={700}>Bold</option>
                        <option value={900}>Black</option>
                    </select>
                </label>
            )}

            {/* Italique */}
            {capabilities.fontStyle && (
                <label className="flex items-center justify-between text-sm">
                    Italique

                    <input
                        type="checkbox"
                        checked={typography.fontStyle === "italic"}
                        onChange={(event) =>
                            update(
                                "fontStyle",
                                event.target.checked ? "italic" : "normal"
                            )
                        }
                    />
                </label>
            )}

            {/* Alignement */}
            {capabilities.textAlign && (
                <label className="flex flex-col gap-1">
                    <span className="text-sm">Alignement</span>

                    <select
                        value={typography.textAlign}
                        onChange={(event) =>
                            update(
                                "textAlign",
                                event.target.value as TypographyStyle["textAlign"]
                            )
                        }
                        className="rounded border border-[#a7a78a] bg-[#ffffe3] p-2"
                    >
                        <option value="left">Gauche</option>
                        <option value="center">Centré</option>
                        <option value="right">Droite</option>
                        <option value="justify">Justifié</option>
                    </select>
                </label>
            )}

            {/* Interligne */}
            {capabilities.lineHeight.enabled && (
                <label className="flex flex-col gap-1">
                    <span className="text-sm">
                        Interligne : {typography.lineHeight}
                    </span>

                    <input
                        type="range"
                        min={capabilities.lineHeight.min}
                        max={capabilities.lineHeight.max}
                        step={capabilities.lineHeight.step}
                        value={typography.lineHeight}
                        onChange={(event) =>
                            update("lineHeight", Number(event.target.value))
                        }
                    />
                </label>
            )}

            {/* Espacement des lettres */}
            {capabilities.letterSpacing.enabled && (
                <label className="flex flex-col gap-1">
                    <span className="text-sm">
                        Espacement : {typography.letterSpacing}px
                    </span>

                    <input
                        type="range"
                        min={capabilities.letterSpacing.min}
                        max={capabilities.letterSpacing.max}
                        step={capabilities.letterSpacing.step}
                        value={typography.letterSpacing}
                        onChange={(event) =>
                            update("letterSpacing", Number(event.target.value))
                        }
                    />
                </label>
            )}

            {/* Décoration */}
            {capabilities.textDecorationLine && (
                <label className="flex flex-col gap-1">
                    <span className="text-sm">Décoration</span>

                    <select
                        value={typography.textDecorationLine}
                        onChange={(event) =>
                            update(
                                "textDecorationLine",
                                event.target.value as TypographyStyle["textDecorationLine"]
                            )
                        }
                        className="rounded border border-[#a7a78a] bg-[#ffffe3] p-2"
                    >
                        <option value="none">Aucune</option>
                        <option value="underline">Souligné</option>
                        <option value="overline">Au-dessus</option>
                        <option value="line-through">Barré</option>
                    </select>
                </label>
            )}

            {capabilities.textDecorationStyle && (
                <label className="flex flex-col gap-1">
                    <span className="text-sm">Style de décoration</span>

                    <select
                        value={typography.textDecorationStyle}
                        onChange={(event) =>
                            update(
                                "textDecorationStyle",
                                event.target.value as TypographyStyle["textDecorationStyle"]
                            )
                        }
                        className="rounded border border-[#a7a78a] bg-[#ffffe3] p-2"
                    >
                        <option value="solid">Continu</option>
                        <option value="double">Double</option>
                        <option value="dotted">Pointillé</option>
                        <option value="dashed">Tirets</option>
                        <option value="wavy">Ondulé</option>
                    </select>
                </label>
            )}
        </div>
    );
}