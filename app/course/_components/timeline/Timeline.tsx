
"use client";

import { useState, type ComponentType } from "react";
import TimelineOverview from "./TimelineOverview";
import TimelineDetail from "./TimelineDetail";
import type { TimelineEvent } from "@/content/timeline.types";

type Props = {
    events: TimelineEvent[];
    /** Mises en page dédiées, par identifiant d'événement. Les autres utilisent DefaultStory. */
    stories?: Record<string, ComponentType<{ event: TimelineEvent }>>;
};

export default function Timeline({ events, stories = {} }: Props) {
    const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

    const selectedIndex = events.findIndex((event) => event.id === selectedEventId);
    const selectedEvent = events[selectedIndex];

    function navigateEvent(direction: -1 | 1) {
        const nextEvent = events[selectedIndex + direction];

        if (nextEvent) setSelectedEventId(nextEvent.id);
    }

    return (
        <div className="w-full flex flex-col gap-4">
            <TimelineOverview
                events={events}
                selectedEventId={selectedEventId}
                onSelect={setSelectedEventId}
            />

            {selectedEvent && (
                <TimelineDetail
                    event={selectedEvent}
                    Story={stories[selectedEvent.id]}
                    currentIndex={selectedIndex}
                    totalEvents={events.length}
                    onPrevious={() => navigateEvent(-1)}
                    onNext={() => navigateEvent(1)}
                    onBack={() => setSelectedEventId(null)}
                />
            )}
        </div>
    );
}
