import type { RefObject } from "react";

import FilesMenu from "../features/files/FilesMenu";
import ControlButton from "./ControlButton";
import FocusButton from "./FocusButton";
import FullscreenButton from "./FullscreenButton";

type Props = {
    containerRef: RefObject<HTMLDivElement | null>;
    isCustomizing: boolean;
    onToggleCustomization: () => void;
    areToolbarsVisible: boolean;
    onToggleToolbars: () => void;
    onResetToolbars: () => void;
};

/** Commandes globales, en bas à droite du Folio. */
export default function FolioControls({
    containerRef,
    isCustomizing,
    onToggleCustomization,
    areToolbarsVisible,
    onToggleToolbars,
    onResetToolbars,
}: Props) {
    return (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
            <button type="button" onClick={onToggleCustomization}>
                {isCustomizing ? "Terminer" : "Personnaliser"}
            </button>

            <FilesMenu />

            <FullscreenButton containerRef={containerRef} />

            <ControlButton
                onClick={onResetToolbars}
                title="Réinitialiser les positions"
                aria-label="Réinitialiser les positions des barres d'outils"
            >
                ↺
            </ControlButton>

            <FocusButton
                isFocused={!areToolbarsVisible}
                onToggle={onToggleToolbars}
            />
        </div>
    );
}
