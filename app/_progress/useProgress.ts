"use client";

import { useSyncExternalStore } from "react";

const CHANGE_EVENT = "relearn:progress";

function subscribe(onChange: () => void) {
    window.addEventListener("storage", onChange); // autres onglets
    window.addEventListener(CHANGE_EVENT, onChange);

    return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener(CHANGE_EVENT, onChange);
    };
}

function useStoredCount(key: string) {
    return useSyncExternalStore<number | null>(
        subscribe,
        () => Number(localStorage.getItem(key)) || 0,
        () => null
    );
}

/**
 * Progression dans un cours, conservée dans le navigateur :
 * - completed : nombre d'étapes terminées ;
 * - revealed : nombre d'étapes terminées que la carte a déjà animées.
 * Valent null tant que la page n'est pas hydratée : le serveur ne les connaît pas.
 */
export default function useProgress(courseId: string) {
    const key = `relearn:progress:${courseId}`;

    const revealedKey = `${key}:revealed`;

    const completed = useStoredCount(key);
    const revealed = useStoredCount(revealedKey);

    function save(storageKey: string, count: number) {
        localStorage.setItem(storageKey, String(count));
        window.dispatchEvent(new Event(CHANGE_EVENT));
    }

    return {
        completed,
        revealed,
        completeStep: (index: number) => save(key, Math.max(completed ?? 0, index + 1)),
        markRevealed: () => save(revealedKey, completed ?? 0),
        reset: () => {
            save(key, 0);
            save(revealedKey, 0);
        },
    };
}
