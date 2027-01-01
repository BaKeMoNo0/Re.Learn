
import { formats } from "./formats";
import type { SheetFormat } from "./formats";
import { getBackgroundStyle, getTextStyle } from "../appearance/appearance.utils";
import type { Appearance } from "../appearance/appearance.types";

/** Style d'une feuille, partagé par l'éditeur (Sheet) et la lecture (SheetView). */
export function getSheetStyle(format: SheetFormat, { colors, layout }: Appearance) {
    const { width, height } = formats[format];

    return {
        ...getBackgroundStyle(colors.background),
        color: colors.color,
        borderColor: colors.borderColor,
        width,
        height,
        padding: layout.padding,
        borderRadius: layout.borderRadius,
    };
}

// Mesurer le texte et déterminer ce qui tient dans une page

const SHEET_BORDER = 1; // Classe "border" de la feuille

export function fitsInFormat(
    content: string,
    format: SheetFormat,
    appearance: Appearance
): boolean {
    if (typeof document === "undefined") return true;

    const dimensions = formats[format];
    const inset = 2 * (SHEET_BORDER + appearance.layout.padding);
    const probe = document.createElement("textarea");

    Object.assign(probe.style, {
        ...getTextStyle(appearance.typography),
        display: "block",
        position: "fixed",
        left: "-10000px",
        top: "0",
        visibility: "hidden",
        width: `${dimensions.width - inset}px`,
        height: `${dimensions.height - inset}px`,
        overflow: "hidden",
        border: "none",
        padding: "0",
        margin: "0",
        boxSizing: "border-box",
        whiteSpace: "pre-wrap",
        overflowWrap: "break-word",
        resize: "none",
    });

    probe.value = content;
    document.body.appendChild(probe);

    const fits = probe.scrollHeight <= probe.clientHeight + 1;

    probe.remove();

    return fits;
}

export function largestFittingPrefix(
    content: string,
    format: SheetFormat,
    appearance: Appearance
): string {
    const characters = Array.from(content);
    let low = 0;
    let high = characters.length;

    while (low < high) {
        const middle = Math.ceil((low + high) / 2);
        const candidate = characters.slice(0, middle).join("");

        if (fitsInFormat(candidate, format, appearance)) {
            low = middle;
        } else {
            high = middle - 1;
        }
    }

    return characters.slice(0, low).join("");
}
