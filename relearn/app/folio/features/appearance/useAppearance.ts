"use client";

import { useCallback, useState } from "react";

import type { Appearance } from "./appearance.types";
import { appearanceDefinitions } from "./definitions";
import type { AppearanceTarget } from "./targets";

/** Contient uniquement les apparences modifiées, les autres viennent des définitions. */
type AppearanceStore = Record<string, Appearance>;

function readAppearance(store: AppearanceStore, { scope, id }: AppearanceTarget): Appearance {
    return store[`${scope}:${id}`] ?? appearanceDefinitions[scope].defaults;
}

export default function useAppearance() {
    const [store, setStore] = useState<AppearanceStore>({});

    const getAppearance = (target: AppearanceTarget) => readAppearance(store, target);

    /** Remplace un ou plusieurs groupes (colors, typography, layout) d'une cible. */
    const updateAppearance = useCallback(
        (target: AppearanceTarget, changes: Partial<Appearance>) => {
            setStore((current) => ({
                ...current,
                [`${target.scope}:${target.id}`]: {
                    ...readAppearance(current, target),
                    ...changes,
                },
            }));
        },
        []
    );

    return { getAppearance, updateAppearance };
}
