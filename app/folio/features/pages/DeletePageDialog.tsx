"use client";

import { useEffect, useRef } from "react";

type Props = {
    attachmentCount: number;
    onCancel: () => void;
    onConfirm: () => void;
};

export default function DeletePageDialog({ attachmentCount, onCancel, onConfirm }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    // showModal garde le focus dans la fenêtre et gère la touche Échap.
    // Next cache les pages quittées sans les démonter : sans close, la fenêtre bloquerait la page suivante.
    useEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();

        return () => dialog?.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            onCancel={onCancel}
            onKeyDown={(event) => event.stopPropagation()} // Les flèches changent de page.
            aria-labelledby="delete-page-title"
            className="m-auto w-full max-w-md rounded-xl bg-[#ffffe3] p-6 text-base
                       font-normal text-[#454536] shadow-xl backdrop:bg-black/40"
        >
            <h2 id="delete-page-title" className="text-xl font-semibold">
                Supprimer cette page ?
            </h2>

            <p className="mt-3 text-sm leading-relaxed">
                Son texte et son apparence seront perdus.
                {attachmentCount > 0 && (
                    ` Elle disparaîtra aussi de ${attachmentCount} étape${attachmentCount > 1 ? "s" : ""} de cours.`
                )}
            </p>

            <div className="mt-6 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg px-4 py-2 hover:bg-[#e7e7d9]"
                >
                    Annuler
                </button>

                <button
                    type="button"
                    onClick={onConfirm}
                    className="rounded-lg bg-[#777b5b] px-4 py-2
                               text-white hover:bg-[#62664a]"
                >
                    Supprimer la page
                </button>
            </div>
        </dialog>
    );
}
