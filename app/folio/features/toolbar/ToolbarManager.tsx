"use client";

import type { ReactNode } from "react";

import FloatingToolbar from "./FloatingToolbar";
import ColorToolbar from "./tools/colors/ColorToolbar";
import TypographyToolbar from "./tools/typography/TypographyToolbar";
import LayoutToolbar from "./tools/layout/LayoutToolbar";

import { targets } from "../appearance/targets";
import type { AppearanceTarget } from "../appearance/targets";
import type { Appearance } from "../appearance/appearance.types";
import type { EditedAppearance } from "../appearance/useFolioAppearance";

type ToolbarManagerProps = {
    edited: EditedAppearance;
    getAppearance: (target: AppearanceTarget) => Appearance;
    resetKey: number;
    visible: boolean;
};

type Toolbar = {
    group: keyof Appearance;
    icon: string;
    label: string;
    initialTop: number;
    content: ReactNode;
    onReset: () => void;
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
    edited: { appearance, defaults, capabilities, update },
    getAppearance,
    resetKey,
    visible,
}: ToolbarManagerProps) {
    const toolbars: Toolbar[] = [
        {
            group: "colors",
            icon: "🎨",
            label: "Couleurs",
            initialTop: 140,
            content: (
                <ColorToolbar
                    colors={appearance.colors}
                    capabilities={capabilities.colors}
                    onChange={(colors) => update({ colors })}
                />
            ),
            onReset: () => update({ colors: defaults.colors }),
        },
        {
            group: "typography",
            icon: "🔤",
            label: "Typographie",
            initialTop: 200,
            content: (
                <TypographyToolbar
                    typography={appearance.typography}
                    capabilities={capabilities.typography}
                    onChange={(typography) => update({ typography })}
                />
            ),
            onReset: () => update({ typography: defaults.typography }),
        },
        {
            group: "layout",
            icon: "📏",
            label: "Disposition",
            initialTop: 260,
            content: (
                <LayoutToolbar
                    layout={appearance.layout}
                    capabilities={capabilities.layout}
                    onChange={(layout) => update({ layout })}
                />
            ),
            onReset: () => update({ layout: defaults.layout }),
        },
    ];

    return toolbars
        .filter(({ group }) => hasEnabledCapabilities(capabilities[group]))
        .map(({ group, icon, label, initialTop, content, onReset }) => {
            const target = targets.toolbar(group);

            return (
                <FloatingToolbar
                    key={group}
                    target={target}
                    appearance={getAppearance(target)}
                    icon={icon}
                    label={label}
                    side="left"
                    initialTop={initialTop}
                    resetKey={resetKey}
                    visible={visible}
                >
                    {content}

                    {/* Couleurs fixes : il reste lisible même quand celles de la barre ne le sont plus. */}
                    <button
                        type="button"
                        onClick={onReset}
                        aria-label={`Réinitialiser : ${label}`}
                        className="mt-5 w-full rounded-lg border border-[#a7a78a] bg-[#ffffe3]
                                   px-3 py-2 text-sm text-[#454536] hover:bg-[#e7e7d9]"
                    >
                        Réinitialiser
                    </button>
                </FloatingToolbar>
            );
        });
}
