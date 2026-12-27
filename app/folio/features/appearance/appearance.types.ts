export type BackgroundStyle = {
    type: "color" | "image";
    color: string;
    image: string | null;
    opacity: number;
    size: "cover" | "contain" | "repeat";
};

export type ColorStyle = {
    color: string;
    background: BackgroundStyle;
    borderColor: string;
};

export type TypographyStyle = {
    fontFamily: string;
    fontSize: number;
    fontWeight: number;
    fontStyle: "normal" | "italic";
    lineHeight: number;
    textAlign: "left" | "center" | "right" | "justify";
    textDecorationLine: "none" | "underline" | "overline" | "line-through";
    textDecorationStyle: "solid" | "double" | "dotted" | "dashed" | "wavy";
    textDecorationColor: string;
    letterSpacing: number;
};

export type LayoutStyle = {
    width: number;
    height: number;
    padding: number;
    margin: number;
    borderRadius: number;
};


export type Appearance = {
    colors: ColorStyle;
    typography: TypographyStyle;
    layout: LayoutStyle;
};


export type NumericCapability = {
    enabled: boolean;
    min?: number;
    max?: number;
    step?: number;
};

export type AppearanceCapabilities = {
    colors: {
        color: boolean;
        background: {
            color: boolean;
            image: boolean;
            opacity: NumericCapability;
            size: boolean;
        };
        borderColor: boolean;
    };

    typography: {
        fontFamily: boolean;
        fontSize: NumericCapability;
        fontWeight: boolean;
        fontStyle: boolean;
        lineHeight: NumericCapability;
        textAlign: boolean;
        textDecorationLine: boolean;
        textDecorationStyle: boolean;
        textDecorationColor: boolean;
        letterSpacing: NumericCapability;
    };

    layout: {
        width: NumericCapability;
        height: NumericCapability;
        padding: NumericCapability;
        margin: NumericCapability;
        borderRadius: NumericCapability;
    };
};


/**
 * Décrit un type d'élément personnalisable :
 * son apparence de départ et ce que l'on peut y modifier.
 */
export type AppearanceDefinition = {
    defaults: Appearance;
    capabilities: AppearanceCapabilities;
};
