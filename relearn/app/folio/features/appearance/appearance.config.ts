
import type { AppearanceCapabilities } from "./appearance.types";

export const appearanceConfig = {
    folio: {
        colors: {
            color: true,
            background: {
                color: true,
                image: true,
                opacity: {
                    enabled: true,
                    min: 0,
                    max: 1,
                    step: 0.05,
                },
                size: true,
            },
            borderColor: true,
        },

        typography: {
            fontFamily: true,
            fontSize: {
                enabled: true,
                min: 10,
                max: 48,
                step: 1,
            },
            fontWeight: true,
            fontStyle: true,
            lineHeight: {
                enabled: true,
                min: 1,
                max: 3,
                step: 0.1,
            },
            textAlign: true,
            textDecorationLine: true,
            textDecorationStyle: true,
            textDecorationColor: true,
            letterSpacing: {
                enabled: true,
                min: -2,
                max: 10,
                step: 0.5,
            },
        },

        layout: {
            width: {
                enabled: true,
                min: 200,
                max: 2000,
                step: 10,
            },
            height: {
                enabled: true,
                min: 200,
                max: 2000,
                step: 10,
            },
            padding: {
                enabled: true,
                min: 0,
                max: 100,
                step: 1,
            },
            margin: {
                enabled: true,
                min: 0,
                max: 100,
                step: 1,
            },
            borderRadius: {
                enabled: true,
                min: 0,
                max: 100,
                step: 1,
            },
        },
    },

    sheet: {
        colors: {
            color: true,
            background: {
                color: true,
                image: true,
                opacity: {
                    enabled: true,
                    min: 0,
                    max: 1,
                    step: 0.05,
                },
                size: true,
            },
            borderColor: true,
        },

        typography: {
            fontFamily: true,
            fontSize: {
                enabled: true,
                min: 10,
                max: 48,
                step: 1,
            },
            fontWeight: true,
            fontStyle: true,
            lineHeight: {
                enabled: true,
                min: 1,
                max: 3,
                step: 0.1,
            },
            textAlign: true,
            textDecorationLine: true,
            textDecorationStyle: true,
            textDecorationColor: true,
            letterSpacing: {
                enabled: true,
                min: -2,
                max: 10,
                step: 0.5,
            },
        },

        layout: {
            width: {
                enabled: true,
                min: 200,
                max: 2000,
                step: 10,
            },
            height: {
                enabled: true,
                min: 200,
                max: 2000,
                step: 10,
            },
            padding: {
                enabled: true,
                min: 0,
                max: 100,
                step: 1,
            },
            margin: {
                enabled: true,
                min: 0,
                max: 100,
                step: 1,
            },
            borderRadius: {
                enabled: true,
                min: 0,
                max: 100,
                step: 1,
            },
        },
    },

    pageNavigation: {
        colors: {
            color: true,
            background: {
                color: true,
                image: false,
                opacity: {
                    enabled: false,
                },
                size: false,
            },
            borderColor: true,
        },

        typography: {
            fontFamily: true,
            fontSize: {
                enabled: true,
                min: 12,
                max: 24,
                step: 1,
            },
            fontWeight: true,
            fontStyle: false,
            lineHeight: {
                enabled: false,
            },
            textAlign: false,
            textDecorationLine: false,
            textDecorationStyle: false,
            textDecorationColor: false,
            letterSpacing: {
                enabled: false,
            },
        },

        layout: {
            width: {
                enabled: false,
            },
            height: {
                enabled: false,
            },
            padding: {
                enabled: false,
            },
            margin: {
                enabled: false,
            },
            borderRadius: {
                enabled: true,
                min: 0,
                max: 30,
                step: 1,
            },
        },
    },

    floatingToolbar: {
        colors: {
            color: true,
            background: {
                color: true,
                image: false,
                opacity: {
                    enabled: false,
                },
                size: false,
            },
            borderColor: true,
        },

        typography: {
            fontFamily: true,
            fontSize: {
                enabled: true,
                min: 12,
                max: 20,
                step: 1,
            },
            fontWeight: true,
            fontStyle: false,
            lineHeight: {
                enabled: false,
            },
            textAlign: false,
            textDecorationLine: false,
            textDecorationStyle: false,
            textDecorationColor: false,
            letterSpacing: {
                enabled: false,
            },
        },

        layout: {
            width: {
                enabled: false,
            },
            height: {
                enabled: false,
            },
            padding: {
                enabled: false,
            },
            margin: {
                enabled: false,
            },
            borderRadius: {
                enabled: true,
                min: 0,
                max: 30,
                step: 1,
            },
        },
    },
} satisfies Record<string, AppearanceCapabilities>;
