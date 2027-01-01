"use client";

import { useId, useState, type ChangeEvent } from "react";
import ControlButton from "../../controls/ControlButton";
import Popover from "../../controls/Popover";
import type { Page } from "../pages/page.types";
import { clearPages } from "../pages/pageMoves";
import { readSavedFolio } from "../storage/savedFolio";
import useSavedFolio, { updateFolio } from "../storage/useSavedFolio";
import { createFolioFile, getFileName, getWrittenPages, importPages } from "./folioFile";

const buttonStyle =
    "block w-full cursor-pointer rounded-lg border border-[#a7a78a] px-4 py-3 text-left hover:bg-[#e7e7d9] " +
    "disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent";

function plural(count: number, singular: string, plural: string) {
    return `${count} ${count > 1 ? plural : singular}`;
}

function downloadFile(name: string, content: string) {
    const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
    const link = document.createElement("a");

    link.href = url;
    link.download = `${name}.json`;
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000); // le temps que le téléchargement commence
}

/** Télécharge des pages dans un fichier, et les remet dans Folio. */
export default function FilesMenu() {
    const menuId = useId();
    const folio = useSavedFolio();
    const [message, setMessage] = useState("");
    const [downloadedPages, setDownloadedPages] = useState<Page[]>([]);

    const writtenPages = getWrittenPages(folio);
    const activePage = writtenPages.find(({ id }) => id === folio.activePageId);

    // Une page modifiée est un nouvel objet : si elle a changé depuis, le fichier ne la contient plus.
    const removablePages = folio.pages.filter((page) => downloadedPages.includes(page));

    function download(pages: Page[], name: string) {
        downloadFile(name, createFolioFile(folio, pages.map(({ id }) => id)));
        setDownloadedPages(pages);
        setMessage("Le fichier est dans tes téléchargements.");
    }

    function removeDownloadedPages() {
        updateFolio((current) => clearPages(current, removablePages.map(({ id }) => id)));
        setDownloadedPages([]);
        setMessage("Folio est allégé.");
    }

    async function handleImport(event: ChangeEvent<HTMLInputElement>) {
        const input = event.currentTarget;
        const messages: string[] = [];
        let addedCount = 0;
        let isSaved = true;

        for (const file of Array.from(input.files ?? [])) {
            const imported = readSavedFolio(await file.text().catch(() => null));

            if (!imported) {
                messages.push(`« ${file.name} » n'est pas un fichier de Folio.`);
                continue;
            }

            isSaved = updateFolio((current) => {
                const result = importPages(current, imported);
                addedCount += result.addedCount;

                return result.folio;
            });
        }

        if (addedCount > 0) messages.unshift(`${plural(addedCount, "page importée", "pages importées")}.`);
        if (messages.length === 0) messages.push("Ces pages sont déjà dans Folio ou dans un cours.");
        if (!isSaved) messages.push("Ton navigateur n'a plus de place : elles disparaîtront au rechargement.");

        input.value = ""; // pour pouvoir choisir le même fichier une deuxième fois
        setDownloadedPages([]);
        setMessage(messages.join(" "));
    }

    return (
        <>
            <ControlButton
                popoverTarget={menuId}
                title="Télécharger ou importer des pages"
                aria-label="Télécharger ou importer des pages"
                className="text-lg"
            >
                ⇅
            </ControlButton>

            <Popover id={menuId} title="Télécharger ou importer">
                <p className="mt-1 text-sm">
                    Un fichier garde le texte, l&apos;apparence et les étapes de cours de chaque page.
                </p>

                <div className="mt-4 flex flex-col gap-2">
                    <button
                        type="button"
                        disabled={!activePage}
                        onClick={() => activePage && download([activePage], getFileName(activePage))}
                        className={buttonStyle}
                    >
                        Télécharger cette page
                    </button>

                    <button
                        type="button"
                        disabled={writtenPages.length === 0}
                        onClick={() => download(writtenPages, `folio-${new Date().toISOString().slice(0, 10)}`)}
                        className={buttonStyle}
                    >
                        Tout télécharger ({plural(writtenPages.length, "page", "pages")})
                        <span className="block text-sm opacity-75">Avec les pages rangées dans un cours.</span>
                    </button>

                    <label className={`${buttonStyle} focus-within:outline-2`}>
                        Importer un fichier
                        <input
                            type="file"
                            accept=".json,application/json"
                            multiple
                            onChange={handleImport}
                            className="sr-only"
                        />
                    </label>
                </div>

                <p role="status" className="mt-4 text-sm empty:hidden">{message}</p>

                {removablePages.length > 0 && (
                    <div className="mt-3 border-t border-[#d5d5b5] pt-4 text-sm">
                        <p>
                            Vérifie que le fichier est bien là, puis allège Folio.
                            Les pages jointes à un cours y restent lisibles.
                        </p>
                        <button type="button" onClick={removeDownloadedPages} className={`mt-3 ${buttonStyle}`}>
                            Retirer de Folio ({plural(removablePages.length, "page", "pages")})
                        </button>
                    </div>
                )}
            </Popover>
        </>
    );
}
