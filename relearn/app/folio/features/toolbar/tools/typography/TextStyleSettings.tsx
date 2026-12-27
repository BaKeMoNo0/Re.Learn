"use client";

import SelectField from "../../fields/SelectField";
import SliderField from "../../fields/SliderField";
import {
    decorationLineOptions,
    decorationStyleOptions,
    fontFamilyOptions,
    fontWeightOptions,
    textAlignOptions,
} from "./typography.options";

import type { TypographyStyle, AppearanceCapabilities } from "../../../appearance/appearance.types";

type TextStyleSettingsProps = {
    typography: TypographyStyle;
    capabilities: AppearanceCapabilities["typography"];
    onChange: (typography: TypographyStyle) => void;
};

export default function TextStyleSettings({
    typography,
    capabilities,
    onChange,
}: TextStyleSettingsProps) {
    const update = (changes: Partial<TypographyStyle>) => {
        onChange({ ...typography, ...changes });
    };

    return (
        <div className="flex flex-col gap-4">
            <SelectField
                label="Police"
                value={typography.fontFamily}
                options={fontFamilyOptions}
                enabled={capabilities.fontFamily}
                onChange={(fontFamily) => update({ fontFamily })}
            />

            <SliderField
                label="Taille"
                unit="px"
                value={typography.fontSize}
                capability={capabilities.fontSize}
                onChange={(fontSize) => update({ fontSize })}
            />

            <SelectField
                label="Graisse"
                value={typography.fontWeight}
                options={fontWeightOptions}
                enabled={capabilities.fontWeight}
                onChange={(fontWeight) => update({ fontWeight })}
            />

            {capabilities.fontStyle && (
                <label className="flex items-center justify-between text-sm">
                    Italique

                    <input
                        type="checkbox"
                        checked={typography.fontStyle === "italic"}
                        onChange={(event) =>
                            update({ fontStyle: event.target.checked ? "italic" : "normal" })
                        }
                    />
                </label>
            )}

            <SelectField
                label="Alignement"
                value={typography.textAlign}
                options={textAlignOptions}
                enabled={capabilities.textAlign}
                onChange={(textAlign) => update({ textAlign })}
            />

            <SliderField
                label="Interligne"
                value={typography.lineHeight}
                capability={capabilities.lineHeight}
                onChange={(lineHeight) => update({ lineHeight })}
            />

            <SliderField
                label="Espacement"
                unit="px"
                value={typography.letterSpacing}
                capability={capabilities.letterSpacing}
                onChange={(letterSpacing) => update({ letterSpacing })}
            />

            <SelectField
                label="Décoration"
                value={typography.textDecorationLine}
                options={decorationLineOptions}
                enabled={capabilities.textDecorationLine}
                onChange={(textDecorationLine) => update({ textDecorationLine })}
            />

            <SelectField
                label="Style de décoration"
                value={typography.textDecorationStyle}
                options={decorationStyleOptions}
                enabled={capabilities.textDecorationStyle}
                onChange={(textDecorationStyle) => update({ textDecorationStyle })}
            />
        </div>
    );
}
