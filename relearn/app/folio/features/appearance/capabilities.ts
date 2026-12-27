import type { AppearanceCapabilities, NumericCapability } from "./appearance.types";

const disabled: NumericCapability = { enabled: false };

function range(min: number, max: number, step = 1): NumericCapability {
    return { enabled: true, min, max, step };
}

/** Tout est modifiable : Folio et feuilles. */
export const fullCapabilities: AppearanceCapabilities = {
    colors: {
        color: true,
        background: {
            color: true,
            image: true,
            opacity: range(0, 1, 0.05),
            size: true,
        },
        borderColor: true,
    },

    typography: {
        fontFamily: true,
        fontSize: range(10, 48),
        fontWeight: true,
        fontStyle: true,
        lineHeight: range(1, 3, 0.1),
        textAlign: true,
        textDecorationLine: true,
        textDecorationStyle: true,
        textDecorationColor: true,
        letterSpacing: range(-2, 10, 0.5),
    },

    layout: {
        width: range(0, 1200),
        height: range(0, 1200),
        padding: range(0, 100),
        margin: range(0, 100),
        borderRadius: range(0, 100),
    },
};

/** Sous-ensemble limité pour les éléments de l'interface. */
export function createInterfaceCapabilities({ maxFontSize }: {
    maxFontSize: number;
}): AppearanceCapabilities {
    return {
        colors: {
            color: true,
            background: {
                color: true,
                image: false,
                opacity: disabled,
                size: false,
            },
            borderColor: true,
        },

        typography: {
            fontFamily: true,
            fontSize: range(12, maxFontSize),
            fontWeight: true,
            fontStyle: false,
            lineHeight: disabled,
            textAlign: false,
            textDecorationLine: false,
            textDecorationStyle: false,
            textDecorationColor: false,
            letterSpacing: disabled,
        },

        layout: {
            width: disabled,
            height: disabled,
            padding: disabled,
            margin: disabled,
            borderRadius: range(0, 30),
        },
    };
}
