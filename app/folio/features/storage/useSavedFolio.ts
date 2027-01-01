"use client";

import { useSyncExternalStore } from "react";
import { initialFolio, readSavedFolio, type SavedFolio } from "./savedFolio";

const STORAGE_KEY = "relearn:folio";
const CHANGE_EVENT = "relearn:folio";

// React compare les lectures successives : une même sauvegarde doit donner le même objet.
let cache: { raw: string | null; folio: SavedFolio } = { raw: null, folio: initialFolio };

function getFolio() {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw !== cache.raw) cache = { raw, folio: readSavedFolio(raw) ?? initialFolio };

    return cache.folio;
}

function subscribe(onChange: () => void) {
    window.addEventListener("storage", onChange); // autres onglets
    window.addEventListener(CHANGE_EVENT, onChange);

    return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener(CHANGE_EVENT, onChange);
    };
}

/** Modifie Folio et l'enregistre aussitôt. Renvoie faux si le navigateur n'a pas pu l'enregistrer. */
export function updateFolio(change: (current: SavedFolio) => SavedFolio) {
    const folio = change(getFolio());
    let isSaved = true;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(folio));
    } catch {
        // Stockage plein : la modification reste en mémoire, jusqu'au rechargement.
        isSaved = false;
    }

    cache = { raw: localStorage.getItem(STORAGE_KEY), folio };
    window.dispatchEvent(new Event(CHANGE_EVENT));

    return isSaved;
}

/** Folio tel qu'il est enregistré dans le navigateur, à jour entre les onglets. */
export default function useSavedFolio() {
    return useSyncExternalStore(subscribe, getFolio, () => initialFolio);
}

/** Faux tant que la page n'est pas hydratée : le serveur ne connaît pas la sauvegarde. */
export function useIsFolioLoaded() {
    return useSyncExternalStore(subscribe, () => true, () => false);
}
