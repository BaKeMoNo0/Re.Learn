"use client";

import ColorPicker from "./ColorPicker";
import type { ColorStyle, AppearanceCapabilities } from "../../../appearance/appearance.types";

type ColorToolbarProps = {
    colors: ColorStyle;
    capabilities: AppearanceCapabilities["colors"];
    onChange: (colors: ColorStyle) => void;
};

export default function ColorToolbar({
    colors,
    capabilities,
    onChange,
}: ColorToolbarProps) {

    const updateColor = (property: "color" | "borderColor", value: string) => {
        onChange({
            ...colors,
            [property]: value,
        });
    };

    const updateBackgroundColor = (value: string) => {
        onChange({
            ...colors,
            background: {  
                ...colors.background,      
                type: "color",
                color: value,
                image: null
            },
        });
    }

    return (
        <div className="flex flex-col gap-4">
            <h3 className="font-semibold">Couleurs</h3>

            {capabilities.color && (
                <ColorPicker
                    label="Couleur du texte"
                    value={colors.color}
                    onChange={(value) => updateColor("color", value)}
                />
            )}

            {capabilities.background.color && (
                <ColorPicker
                    label="Fond"
                    value={colors.background.color}
                    onChange={updateBackgroundColor}
                />
            )}

            {capabilities.borderColor && (
                <ColorPicker
                    label="Couleur de bordure"
                    value={colors.borderColor}
                    onChange={(value) => updateColor("borderColor", value)}
                />
            )}
        </div>
    );
}