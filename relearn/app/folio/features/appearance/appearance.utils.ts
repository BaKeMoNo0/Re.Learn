import type { CSSProperties } from "react";
import type { BackgroundStyle, TypographyStyle } from "./appearance.types";

export function getBackgroundStyle(
    background: BackgroundStyle
): CSSProperties {
    if (background.type === "image" && background.image) {
        return {
            backgroundColor: background.color,
            backgroundImage: `url(${background.image})`,
            backgroundSize: background.size,
            backgroundRepeat:
                background.size === "repeat" ? "repeat" : "no-repeat",
        };
    }

    return {
        backgroundColor: background.color,
    };
}
/**
 * Style du texte d'une feuille. Partagé par l'affichage et par la mesure
 * (sheet.utils.ts) : les deux doivent rester identiques.
 */
export function getTextStyle(typography: TypographyStyle) {
    return {
        fontFamily: typography.fontFamily,
        fontSize: `${typography.fontSize}px`,
        fontWeight: String(typography.fontWeight),
        fontStyle: typography.fontStyle,
        lineHeight: String(typography.lineHeight),
        textAlign: typography.textAlign,
        letterSpacing: `${typography.letterSpacing}px`,
        textDecorationLine: typography.textDecorationLine,
        textDecorationStyle: typography.textDecorationStyle,
        textDecorationColor: typography.textDecorationColor,
    } satisfies CSSProperties;
}
