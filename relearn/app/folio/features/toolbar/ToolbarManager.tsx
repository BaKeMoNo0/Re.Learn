
"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

import FloatingToolbar from "./FloatingToolbar";

import ColorToolbar from "./tools/colors/ColorToolbar";
import TypographyToolbar from "./tools/typography/TypographyToolbar";
import LayoutToolbar from "./tools/layout/LayoutToolbar";

import type { 
    Appearance, 
    AppearanceCapabilities,
    ColorStyle, 
    LayoutStyle, 
    TypographyStyle,
} from "../appearance/appearance.types";


type ToolbarManagerProps = {
    controlsContainer: HTMLDivElement | null;

    // Apparence propre aux barres flottantes.
    colorsAppearance: Appearance;
    typographyAppearance: Appearance;
    layoutAppearance: Appearance;

    // Apparence et capacités de la cible active.
    targetAppearance: Appearance | null;
    targetCapabilities: AppearanceCapabilities | null;

    onColorsChange: (colors: ColorStyle) => void;
    onTypographyChange: (typography: TypographyStyle) => void;
    onLayoutChange: (layout: LayoutStyle) => void;
};


function hasEnabledCapabilities(value: unknown): boolean {
    if (typeof value === "boolean") {
        return value;
    }

    if (typeof value !== "object" || value === null) {
        return false;
    }

    return Object.values(value).some(hasEnabledCapabilities);
}

export default function ToolbarManager({
    controlsContainer,
    colorsAppearance,
    typographyAppearance,
    layoutAppearance,
    targetAppearance,
    targetCapabilities,
    onColorsChange,
    onTypographyChange,
    onLayoutChange,
}: ToolbarManagerProps) {

    const [toolbarResetTrigger, setToolbarResetTrigger] = useState(0);
    const [visible, setVisible] = useState(true);

    const resetToolbarPositions = () => {
        setToolbarResetTrigger((trigger) => trigger + 1);
    };

    return (
        <>
            {targetAppearance && targetCapabilities && (
                <>
                    {/* Couleurs */}
                    {hasEnabledCapabilities(targetCapabilities.colors) && (
                        <FloatingToolbar
                            appearance={colorsAppearance}
                            icon="🎨"
                            label="Couleurs"
                            side="left"
                            initialTop={140}
                            resetKey={toolbarResetTrigger}
                            visible={visible}
                        >
                            <ColorToolbar
                                colors={targetAppearance.colors}
                                capabilities={targetCapabilities.colors}
                                onChange={onColorsChange}
                            />
                        </FloatingToolbar>
                    )}

                    {/* Typographie */}
                    {hasEnabledCapabilities(targetCapabilities.typography) && (
                        <FloatingToolbar
                            appearance={typographyAppearance}
                            icon="🔤"
                            label="Typographie"
                            side="left"
                            initialTop={200}
                            resetKey={toolbarResetTrigger}
                            visible={visible}
                        >
                            <TypographyToolbar
                                typography={targetAppearance.typography}
                                capabilities={targetCapabilities.typography}
                                onChange={onTypographyChange}
                            />
                        </FloatingToolbar>
                    )}

                    {/* Disposition */}
                    {hasEnabledCapabilities(targetCapabilities.layout) && (
                        <FloatingToolbar
                            appearance={layoutAppearance}
                            icon="📏"
                            label="Disposition"
                            side="left"
                            initialTop={260}
                            resetKey={toolbarResetTrigger}
                            visible={visible}
                        >
                            <LayoutToolbar
                                layout={targetAppearance.layout}
                                capabilities={targetCapabilities.layout}
                                onChange={onLayoutChange}
                            />
                        </FloatingToolbar>
                    )}
                </>
            )}

            {/* Commandes globales des toolbars */}
            {controlsContainer &&
                createPortal(
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={resetToolbarPositions}
                            title="Réinitialiser les positions"
                            aria-label="Réinitialiser les positions des barres d'outils"
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d5d5b5] bg-[#ffffe3] shadow-lg hover:bg-[#eeeed7]"
                        >
                            ↺
                        </button>

                        <button
                            type="button"
                            onClick={() => setVisible((current) => !current)}
                            title={visible ? "Mode Focus" : "Afficher les barres d'outils"}
                            aria-label={visible ? "Masquer les barres d'outils" : "Afficher les barres d'outils"}
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d5d5b5] bg-[#ffffe3] text-lg shadow-lg hover:bg-[#eeeed7]"
                        >
                            ◎
                        </button>
                    </div>,
                    controlsContainer
                )
            }
        </>
    );
}
