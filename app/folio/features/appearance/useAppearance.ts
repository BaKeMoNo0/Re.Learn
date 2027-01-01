"use client";

import { useCallback } from "react";

import useSavedFolio, { updateFolio } from "../storage/useSavedFolio";
import type { Appearance } from "./appearance.types";
import { readAppearance } from "./appearance.utils";
import { getAppearanceKey, type AppearanceTarget } from "./targets";

export default function useAppearance() {
    const { appearances } = useSavedFolio();

    const getAppearance = (target: AppearanceTarget) => readAppearance(appearances, target);

    /** Remplace un ou plusieurs groupes (colors, typography, layout) d'une cible. */
    const updateAppearance = useCallback(
        (target: AppearanceTarget, changes: Partial<Appearance>) => {
            updateFolio((folio) => ({
                ...folio,
                appearances: {
                    ...folio.appearances,
                    [getAppearanceKey(target)]: {
                        ...readAppearance(folio.appearances, target),
                        ...changes,
                    },
                },
            }));
        },
        []
    );

    return { getAppearance, updateAppearance };
}
