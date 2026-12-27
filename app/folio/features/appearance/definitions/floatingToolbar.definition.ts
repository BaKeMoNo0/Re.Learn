import { createInterfaceCapabilities } from "../capabilities";
import type { AppearanceDefinition } from "../appearance.types";

export const floatingToolbarDefinition: AppearanceDefinition = {
    capabilities: createInterfaceCapabilities({ maxFontSize: 20 }),

    defaults: {
        colors: {
            color: "#454536",
            background: {
                type: "color",
                color: "#d8d9b8",
                image: null,
                opacity: 1,
                size: "cover",
            },
            borderColor: "#a7a78a",
        },

        typography: {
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
        },

        layout: {
            width: 0,
            height: 0,
            padding: 8,
            margin: 0,
            borderRadius: 12,
        },
    },
};
