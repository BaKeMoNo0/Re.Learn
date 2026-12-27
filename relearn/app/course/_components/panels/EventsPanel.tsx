import Image from "next/image";
import type { TimelinePanel } from "../timeline/timeline.types";

import SpeechBubble from "../bubbles/SpeechBubble";

type Props = {
    panel: TimelinePanel;
    className?: string;
};

export default function EventsPanel({ panel, className = "" }: Props) {
    return (
        <article className={`relative w-full overflow-hidden ${className}`}>
            {/* TITRE */}
            <div className="w-full">
                <SpeechBubble variant="narration">
                    {(panel.date || panel.place) && (
                        <span className="text-sm">
                            {[panel.date, panel.place].filter(Boolean).join(", ")}
                        </span>
                    )}

                    <h3 className="text-xl font-bold">
                        {panel.title}
                    </h3>
                </SpeechBubble>
            </div>

            {/* IMAGE */}
            {panel.image && (
                <Image
                    src={panel.image}
                    alt={panel.imageAlt ?? panel.title}
                    className="block h-auto w-full my-1"
                />
            )}

            {/* DESCRIPTION */}
            <p className="mt-4 leading-relaxed">{panel.description}</p>
        </article>
    );
}
