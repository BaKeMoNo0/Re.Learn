"use client";

import { useEffect, useState } from "react";
import ControlButton from "./ControlButton";

type FullscreenButtonProps = {
    containerRef: React.RefObject<HTMLDivElement | null>;
}

export default function FullscreenButton({ containerRef }: FullscreenButtonProps) {
    
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const container = containerRef.current;

        const handleFullscreenChange = () => {
            setIsFullscreen(
                document.fullscreenElement === container
            );
        };

        document.addEventListener(
            "fullscreenchange",
            handleFullscreenChange
        );

        return () => {
            document.removeEventListener(
                "fullscreenchange",
                handleFullscreenChange
            );

            // Next cache la page quittée sans la démonter : toujours en plein écran,
            // elle resterait invisible et bloquerait les clics sur la page suivante.
            if (container && document.fullscreenElement === container) {
                document.exitFullscreen().catch(() => {});
            }

            setIsFullscreen(false);
        };
    }, [containerRef]);

    async function toggleFullscreen() {
        try {
            if (document.fullscreenElement === containerRef.current) {
                await document.exitFullscreen();
            } else {
                await containerRef.current?.requestFullscreen();
            }
        } catch (error) {
            console.error("Impossible de modifier le plein écran :", error);
        }
    }

    return (
        <ControlButton
            onClick={toggleFullscreen}
            aria-label={
                isFullscreen
                    ? "Quitter le plein écran"
                    : "Passer en plein écran"
            }
            className="text-lg"
        >
            {isFullscreen ? "↙" : "↗"}
        </ControlButton>
    );
}