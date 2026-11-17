
import type { Appearance, ColorStyle, TypographyStyle, LayoutStyle,} from "../appearance.types";

export const defaultFolioColors: ColorStyle = {
    color: "#454536",
    background: {
        type: "color",
        color: "#ffffe3",
        image: null,
        opacity: 1,
        size: "cover",
    },
    borderColor: "#2c2c2b",
};

export const defaultFolioTypography: TypographyStyle = {
    fontFamily: "Arial",
    fontSize: 16,
    fontWeight: 400,
    fontStyle: "normal",
    lineHeight: 1.5,
    textAlign: "left",
    textDecorationLine: "none",
    textDecorationStyle: "solid",
    textDecorationColor: "#454536",
    letterSpacing: 0,
};

export const defaultFolioLayout: LayoutStyle = {
    width: 0,
    height: 0,
    padding: 16,
    margin: 0,
    borderRadius: 0,
};

export const defaultFolioAppearance: Appearance = {
    colors: defaultFolioColors,
    typography: defaultFolioTypography,
    layout: defaultFolioLayout,
};

export function createDefaultFolioAppearance(): Appearance {
    return structuredClone(defaultFolioAppearance);
}
