"use client";

import { useCallback, useState } from "react";

import useSelection from "../selection/useSelection";
import type { EditorMode } from "../selection/selection.types";

export default function useEditorController() {
    const [mode, setMode] = useState<EditorMode>("edit");
    const { selection, select, clearSelection } = useSelection();

    const toggleCustomization = useCallback(() => {
        setMode((current) => current === "edit" ? "customize" : "edit");
        clearSelection();
    }, [clearSelection]);

    return {
        mode,
        isCustomizing: mode === "customize",
        selection,
        select,
        toggleCustomization,
    };
}
