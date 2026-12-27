import { fullCapabilities } from "../capabilities";
import type { AppearanceDefinition } from "../appearance.types";

export const sheetDefinition: AppearanceDefinition = {
    capabilities: fullCapabilities,

    defaults: {
        colors: {
            color: "#454536",
            background: {
                type: "color",
                color: "#ffffe3",
                image: null,
                opacity: 1,
                size: "cover",
            },
            borderColor: "#2c2c2b",
        },

        typography: {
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
        },

        layout: {
            width: 0,
            height: 0,
            padding: 20,
            margin: 0,
            borderRadius: 12,
        },
    },
};
