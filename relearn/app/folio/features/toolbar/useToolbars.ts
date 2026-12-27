"use client";

import { useState } from "react";

/** État commun à toutes les barres flottantes. */
export default function useToolbars() {
    const [visible, setVisible] = useState(true);
    const [resetKey, setResetKey] = useState(0);

    return {
        visible,
        resetKey,
        toggleVisible: () => setVisible((current) => !current),
        resetPositions: () => setResetKey((current) => current + 1),
    };
}
