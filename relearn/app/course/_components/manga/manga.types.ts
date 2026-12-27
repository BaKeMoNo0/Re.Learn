import type { ComponentType } from "react";

/** Une case de la planche. */
export type Scene =
    | { type: "narration"; text: string }
    | { type: "question"; text: string; answer?: string }
    | { type: "event"; title: string; text: string; date?: string; place?: string }
    | { type: "activity"; title: string; Activity: ComponentType };

/** Chaque ligne contient une à trois cases, qui se partagent la largeur. */
export type MangaRow = Scene[];
