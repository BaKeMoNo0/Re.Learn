"use client";

import useAppearance from "./useAppearance";
import { appearanceDefinitions } from "./definitions";
import { targets } from "./targets";

import type { Appearance, AppearanceCapabilities } from "./appearance.types";
import type { EditorMode, Selection } from "../editor/selection/selection.types";

type Props = {
    activePageId: string;
    mode: EditorMode;
    selection: Selection | null;
};

/** Ce que les barres d'outils sont en train de modifier. */
export type EditedAppearance = {
    appearance: Appearance;
    /** Apparence d'origine, pour pouvoir y revenir. */
    defaults: Appearance;
    capabilities: AppearanceCapabilities;
    update: (changes: Partial<Appearance>) => void;
};

export default function useFolioAppearance({ activePageId, mode, selection }: Props) {
    const { getAppearance, updateAppearance } = useAppearance();

    // En mode edit : la feuille active. En mode customize : l'élément sélectionné.
    const target = mode === "edit"
        ? targets.sheet(activePageId)
        : selection?.target ?? null;

    const edited: EditedAppearance | null = target && {
        appearance: getAppearance(target),
        defaults: appearanceDefinitions[target.scope].defaults,
        capabilities: appearanceDefinitions[target.scope].capabilities,
        update: (changes) => updateAppearance(target, changes),
    };

    return { getAppearance, edited };
}
