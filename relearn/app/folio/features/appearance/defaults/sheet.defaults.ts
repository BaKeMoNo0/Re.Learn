import type {
    Appearance,
    ColorStyle,
    TypographyStyle,
    LayoutStyle
} from "../appearance.types";


export const defaultSheetColors: ColorStyle = {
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

export const defaultSheetTypography: TypographyStyle = {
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

export const defaultSheetLayout: LayoutStyle = {
    width: 0,
    height: 0,
    padding: 20,
    margin: 0,
    borderRadius: 12,
};

export const defaultSheetAppearance: Appearance = {
    colors: defaultSheetColors,
    typography: defaultSheetTypography,
    layout: defaultSheetLayout,
};

export function createDefaultSheetAppearance(): Appearance {
    return structuredClone(defaultSheetAppearance);
}