
"use client";

import { useState } from "react";
import TimelineOverview from "./TimelineOverview";
import TimelineDetail from "./TimelineDetail";
import { timelineEvents } from "../timeline/timelineEvents";

export default function Timeline() {
    const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

    const selectedEvent = timelineEvents.find((event) => event.id === selectedEventId);

    function navigateEvent(direction: -1 | 1) {
        const currentIndex = timelineEvents.findIndex((event) => event.id === selectedEventId);

        const nextIndex = currentIndex + direction;

        if (nextIndex < 0 || nextIndex >= timelineEvents.length) {return;}

        setSelectedEventId(timelineEvents[nextIndex].id);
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
                    currentIndex={timelineEvents.findIndex(
                        (event) => event.id === selectedEventId
                    )}
                    totalEvents={timelineEvents.length}
                    onPrevious={() => navigateEvent(-1)}
                    onNext={() => navigateEvent(1)}
                    onBack={() => setSelectedEventId(null)}
                />
            )}
        </div>
    );
}
