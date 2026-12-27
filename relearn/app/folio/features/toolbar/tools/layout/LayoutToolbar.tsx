"use client";

import SliderField from "../../fields/SliderField";
import type { LayoutStyle, AppearanceCapabilities } from "../../../appearance/appearance.types";

type LayoutToolbarProps = {
    layout: LayoutStyle;
    capabilities: AppearanceCapabilities["layout"];
    onChange: (layout: LayoutStyle) => void;
};

const fields: { property: keyof LayoutStyle; label: string }[] = [
    { property: "width", label: "Largeur" },
    { property: "height", label: "Hauteur" },
    { property: "padding", label: "Marge intérieure" },
    { property: "margin", label: "Marge extérieure" },
    { property: "borderRadius", label: "Arrondi" },
];

export default function LayoutToolbar({
    layout,
    capabilities,
    onChange,
}: LayoutToolbarProps) {
    return (
        <div className="flex flex-col gap-4">
            <h3 className="font-semibold">Disposition</h3>

            {fields.map(({ property, label }) => (
                <SliderField
                    key={property}
                    label={label}
                    unit="px"
                    value={layout[property]}
                    capability={capabilities[property]}
                    onChange={(value) => onChange({ ...layout, [property]: value })}
                />
            ))}
        </div>
    );
}
