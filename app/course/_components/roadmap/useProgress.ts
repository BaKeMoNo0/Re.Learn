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

/**
 * Nombre d'étapes terminées d'un cours, conservé dans le navigateur.
 * Vaut null tant que la page n'est pas hydratée : le serveur ne le connaît pas.
 */
export default function useProgress(courseId: string) {
    const key = `relearn:progress:${courseId}`;

    const completed = useSyncExternalStore<number | null>(
        subscribe,
        () => Number(localStorage.getItem(key)) || 0,
        () => null
    );

    function save(count: number) {
        localStorage.setItem(key, String(count));
        window.dispatchEvent(new Event(CHANGE_EVENT));
    }

    return {
        completed,
        completeStep: (index: number) => save(Math.max(completed ?? 0, index + 1)),
        reset: () => save(0),
    };
}
