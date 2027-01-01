"use client";

import { useState } from "react";
import DeletePageDialog from "./DeletePageDialog";

type Props = {
    isBlank: boolean;
    /** Nombre d'étapes de cours auxquelles la page est jointe. */
    attachmentCount: number;
    disabled: boolean;
    onDelete: () => void;
};

export default function DeletePageButton({ isBlank, attachmentCount, disabled, onDelete }: Props) {
    const [isConfirming, setIsConfirming] = useState(false);
    const hasNothingToLose = isBlank && attachmentCount === 0;

    return (
        <>
            <button
                type="button"
                onClick={() => (hasNothingToLose ? onDelete() : setIsConfirming(true))}
                disabled={disabled}
                aria-label="Supprimer la page"
                title="Supprimer la page"
                className="rounded-full p-2 transition hover:bg-[#d8d9b8]
                           disabled:cursor-default disabled:opacity-30"
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M2.5 4.5h11M6 4.5v-2h4v2M4 4.5l.6 9h6.8l.6-9M6.7 7v4M9.3 7v4" />
                </svg>
            </button>

            {isConfirming && (
                <DeletePageDialog
                    attachmentCount={attachmentCount}
                    onCancel={() => setIsConfirming(false)}
                    onConfirm={onDelete}
                />
            )}
        </>
    );
}
