"use client";

import TextStyleSettings from "./TextStyleSettings";
import type { TypographyStyle, AppearanceCapabilities } from "../../../appearance/appearance.types";

type TypographyToolbarProps = {
    typography: TypographyStyle;
    capabilities: AppearanceCapabilities["typography"];
    onChange: (typography: TypographyStyle) => void;
};

export default function TypographyToolbar({
    typography,
    capabilities,
    onChange,
}: TypographyToolbarProps) {
    return (
        <div className="flex flex-col gap-4">
            <h3 className="font-semibold">Typographie</h3>

            <TextStyleSettings
                typography={typography}
                capabilities={capabilities}
                onChange={onChange}
            />
        </div>
    );
}