
"use client";

import { useState } from "react";
import TimelineOverview from "./TimelineOverview";
import TimelineDetail from "./TimelineDetail";
import type { TimelineEvent } from "./timeline.types";

type Props = {
    events: TimelineEvent[];
};

export default function Timeline({ events }: Props) {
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
