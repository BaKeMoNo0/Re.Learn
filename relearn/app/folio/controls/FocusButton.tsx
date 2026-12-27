import ControlButton from "./ControlButton";

type Props = {
    isFocused: boolean;
    onToggle: () => void;
};

export default function FocusButton({ isFocused, onToggle }: Props) {
    return (
        <ControlButton
            onClick={onToggle}
            title={isFocused ? "Afficher les barres d'outils" : "Mode Focus"}
            aria-label={
                isFocused
                    ? "Afficher les barres d'outils"
                    : "Masquer les barres d'outils"
            }
            className="text-lg"
        >
            ◎
        </ControlButton>
    );
}
