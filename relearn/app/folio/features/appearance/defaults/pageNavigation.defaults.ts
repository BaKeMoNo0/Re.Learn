
import type { Appearance, ColorStyle, TypographyStyle, LayoutStyle, } from "../appearance.types";

export const defaultPageNavigationColors: ColorStyle = {
    color: "#454536",
    background: {
        type: "color",
        color: "#d8d9b8",
        image: null,
        opacity: 1,
        size: "cover",
    },
    borderColor: "#a7a78a",
};

export const defaultPageNavigationTypography: TypographyStyle = {
    fontFamily: "Arial",
    fontSize: 14,
    fontWeight: 400,
    fontStyle: "normal",
    lineHeight: 1.5,
    textAlign: "center",
    textDecorationLine: "none",
    textDecorationStyle: "solid",
    textDecorationColor: "#454536",
    letterSpacing: 0,
};

export const defaultPageNavigationLayout: LayoutStyle = {
    width: 0,
    height: 0,
    padding: 8,
    margin: 0,
    borderRadius: 20,
};

export const defaultPageNavigationAppearance: Appearance = {
    colors: defaultPageNavigationColors,
    typography: defaultPageNavigationTypography,
    layout: defaultPageNavigationLayout,
};

export function createDefaultPageNavigationAppearance(): Appearance {
    return structuredClone(defaultPageNavigationAppearance);
}
