"use client";

import { useCallback } from "react";

import type { SavedFolio } from "../storage/savedFolio";
import useSavedFolio, { updateFolio } from "../storage/useSavedFolio";
import type { Appearance } from "./appearance.types";
import { appearanceDefinitions } from "./definitions";
import type { AppearanceTarget } from "./targets";

/** Seules les apparences modifiées sont enregistrées, les autres viennent des définitions. */
function readAppearance(appearances: SavedFolio["appearances"], { scope, id }: AppearanceTarget): Appearance {
    return appearances[`${scope}:${id}`] ?? appearanceDefinitions[scope].defaults;
}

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
                    [`${target.scope}:${target.id}`]: {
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
