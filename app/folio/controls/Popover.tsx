import type { ReactNode } from "react";

type Props = {
    /** Le bouton qui l'ouvre porte popoverTarget={id}. */
    id: string;
    title: string;
    children: ReactNode;
};

/** Petite fenêtre du Folio. Le navigateur gère l'ouverture, Échap et le clic en dehors. */
export default function Popover({ id, title, children }: Props) {
    return (
        <div
            id={id}
            popover="auto"
            role="dialog"
            aria-label={title}
            className="m-auto max-h-[80vh] w-full max-w-sm overflow-y-auto rounded-xl border border-[#d5d5b5]
                       bg-[#ffffe3] p-6 text-base text-[#454536] shadow-xl backdrop:bg-black/20"
        >
            <h2 className="text-lg font-semibold">{title}</h2>
            {children}
        </div>
    );
}
