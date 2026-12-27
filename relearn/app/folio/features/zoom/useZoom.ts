"use client";

import { useEffect, useState } from "react";

const MIN_ZOOM = 25;
const MAX_ZOOM = 200;

export default function useZoom(initialZoom = 100) {
    // Valeur non arrondie : sinon les petits mouvements du pavé tactile
    // seraient annulés par l'arrondi à chaque événement.
    const [zoom, setZoom] = useState(initialZoom);

    useEffect(() => {
        function handleWheel(event: WheelEvent) {
            // Ctrl + molette ou pincement du pavé tactile
            if (!event.ctrlKey) return;

            // Empêche le navigateur de zoomer sur toute la page
            event.preventDefault();

            const factor = Math.exp(-event.deltaY * 0.002);

            setZoom((current) =>
                Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current * factor))
            );
        }

        window.addEventListener("wheel", handleWheel, { passive: false });

        return () => window.removeEventListener("wheel", handleWheel);
    }, []);

    return zoom;
}
