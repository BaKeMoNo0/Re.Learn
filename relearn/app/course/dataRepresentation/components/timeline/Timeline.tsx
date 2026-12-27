
"use client";

import { useState } from "react";
import TimelineOverview from "./TimelineOverview";
import TimelineDetail from "./TimelineDetail";
import { timelineEvents } from "./timelineEvents";

export default function Timeline() {
    const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

    const selectedIndex = timelineEvents.findIndex((event) => event.id === selectedEventId);
    const selectedEvent = timelineEvents[selectedIndex];

    function navigateEvent(direction: -1 | 1) {
        const nextEvent = timelineEvents[selectedIndex + direction];

        if (nextEvent) setSelectedEventId(nextEvent.id);
    }

    return (
        <div className="w-full flex flex-col gap-4">
            <TimelineOverview
                events={timelineEvents}
                selectedEventId={selectedEventId}
                onSelect={setSelectedEventId}
            />

            {selectedEvent && (
                <TimelineDetail
                    event={selectedEvent}
                    currentIndex={selectedIndex}
                    totalEvents={timelineEvents.length}
                    onPrevious={() => navigateEvent(-1)}
                    onNext={() => navigateEvent(1)}
                    onBack={() => setSelectedEventId(null)}
                />
            )}
        </div>
    );
}
