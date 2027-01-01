"use client"; // Passée en prop à Timeline, qui s'exécute dans le navigateur.

import type { TimelineEvent } from "@/content/timeline.types";
import EventsPanel from "../../../_components/panels/EventsPanel";

type Props = {
    event: TimelineEvent;
};

export default function AbacusStory({ event }: Props) {
    const panels = Object.fromEntries(
        (event.details?.panels ?? []).map((panel) => [
            panel.id,
            panel,
        ])
    );

    const sumer = panels["sumer"];
    const salamis = panels["salamis"];
    const roman = panels["roman"];
    const chinese = panels["chinese"];
    const japanese = panels["japanese"];

    return (
        <div className="p-5 md:p-8">

            <div className="grid md:grid-cols-3 md:items-start">

                {/* COLONNE GAUCHE */}
                <div className="flex flex-col gap-5 justify-self-center">
                    {sumer && (
                        <EventsPanel panel={sumer} className="max-w-90" />
                    )}

                    {roman && (
                        <EventsPanel panel={roman} className="max-w-90" />
                    )}
                </div>

                {/* CENTRE */}
                {salamis && (
                    <EventsPanel
                        panel={salamis}
                        className="max-w-81 justify-self-center"
                    />
                )}

                {/* COLONNE DROITE */}
                <div className="flex flex-col gap-5 justify-self-center">
                    {chinese && (
                        <EventsPanel panel={chinese} className="max-w-90" />
                    )}

                    {japanese && (
                        <EventsPanel panel={japanese} className="max-w-90" />
                    )}
                </div>
            </div>

            {/* CONCLUSION */}
            {event.details?.closingNote && (
                <div className="relative mx-auto max-w-3xl py-8 text-center">
                    <div className="mx-auto mb-4 h-px w-24 bg-[#a7a78a]" />

                    <p className="text-lg font-serif whitespace-pre-line leading-relaxed text-[#454536]">
                        {event.details.closingNote}
                    </p>

                    <div className="mx-auto mt-4 h-px w-24 bg-[#a7a78a]" />
                </div>
            )}
        </div>
    );
}
