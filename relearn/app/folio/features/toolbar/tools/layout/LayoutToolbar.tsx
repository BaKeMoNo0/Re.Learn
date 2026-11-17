"use client";

import type { LayoutStyle, AppearanceCapabilities } from "../../../appearance/appearance.types";

type LayoutToolbarProps = {
    layout: LayoutStyle;
    capabilities: AppearanceCapabilities["layout"];
    onChange: (layout: LayoutStyle) => void;
};

export default function LayoutToolbar({
    layout,
    capabilities,
    onChange,
}: LayoutToolbarProps) {
    const update = <K extends keyof LayoutStyle>(
        property: K,
        value: LayoutStyle[K]
    ) => {
        onChange({
            ...layout,
            [property]: value,
        });
    };

    const renderSlider = (
        label: string,
        property: keyof LayoutStyle,
        min: number,
        max: number
    ) => (
        <label className="flex flex-col gap-1" key={property}>
            <span className="text-sm">
                {label} : {layout[property]}px
            </span>

            <input
                type="range"
                min={min}
                max={max}
                value={layout[property]}
                onChange={(event) =>
                    update(property, Number(event.target.value))
                }
            />
        </label>
    );

    return (
        <div className="flex flex-col gap-4">
            <h3 className="font-semibold">Disposition</h3>

            {capabilities.width.enabled && (renderSlider("Largeur", "width", 0, 1200))}
            {capabilities.height.enabled && (renderSlider("Hauteur", "height", 0, 1200))}
            {capabilities.padding.enabled && (renderSlider("Marge intérieure", "padding", 0, 100))}
            {capabilities.margin.enabled && (renderSlider("Marge extérieure", "margin", 0, 100))}
            {capabilities.borderRadius.enabled && (renderSlider("Arrondi", "borderRadius", capabilities.borderRadius.min ?? 0, capabilities.borderRadius.max ?? 100))}
        </div>
    );
}