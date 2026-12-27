import type { AppearanceTarget } from "../../appearance/targets";

export type EditorMode = "edit" | "customize";

export const elementTypes = ["button", "text", "shape", "container"] as const;

export type ElementType = typeof elementTypes[number];

export type Selection = {
    target: AppearanceTarget;
    elementType: ElementType;
};
