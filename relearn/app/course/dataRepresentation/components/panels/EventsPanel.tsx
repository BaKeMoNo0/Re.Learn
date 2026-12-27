
import Image from "next/image";
import type { TimelinePanel as TimelinePanelData } from "../timeline/TimelineEvent";

import Panel from "./Panel";
import SpeechBubble from "../bubbles/SpeechBubble";

type Props = {
    panel: TimelinePanelData;
    variant?: "default" | "overlay" | "top-overlay";
    className?: string;
};

export default function EventsPanel({
    panel,
    variant = "default",
    className = "",
}: Props) {
    const isOverlay = variant === "overlay" || variant === "top-overlay";
    const descriptionOverlay = variant === "overlay";

    return (
        <Panel className={`relative w-full ${className}`}>
            {/* TITRE */}
            {panel.date && panel.title && (
                <div className={isOverlay ? "w-full absolute top-0 z-10 p-2" : "w-full"}>
                    <SpeechBubble variant="narration">
                        <span className="text-xs font-bold uppercase tracking-wider">
                            {panel.date} - {panel.place}
                        </span>

                        <h3 className="text-xl font-bold">
                            {panel.title}
                        </h3>
                    </SpeechBubble>
                </div>
            )}

            {/* IMAGE */}
            {panel.image && (
                <Image
                    src={panel.image}
                    alt={panel.imageAlt ?? panel.title ?? ""}
                    width={panel.image.width}
                    height={panel.image.height}
                    className="block h-auto w-full my-1"
                />
            )}

            {/* DESCRIPTION */}
            {panel.description && (
                <div
                    className={
                        descriptionOverlay
                            ? "w-full absolute bottom-0 z-10 p-2"
                            : "w-full"
                    }
                >
                    <SpeechBubble variant="narration">
                        <p className="text-sm">
                            {panel.description}
                        </p>
                    </SpeechBubble>
                </div>
            )}
        </Panel>
    );
}
