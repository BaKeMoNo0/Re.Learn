import type { ComponentType } from "react";
import type { Scene, SceneRow } from "@/content/course.types";
import SpeechBubble from "../bubbles/SpeechBubble";
import EventsPanel from "../panels/EventsPanel";
import { keepPunctuation } from "../utils/typography";

/** Composant de chaque activité du cours, par nom. */
type Activities = Record<string, ComponentType>;

// Trame de points, comme sur une planche imprimée.
const screentone = "bg-[radial-gradient(color-mix(in_srgb,var(--ink)_28%,transparent)_1.2px,transparent_1.2px)] bg-size-[7px_7px]";

function getColumns(row: SceneRow, index: number) {
    if (row.length === 1) return "";
    if (row.length === 3) return "md:grid-cols-3";

    // Alterner les largeurs évite l'effet de tableau.
    return index % 2 === 0 ? "md:grid-cols-[3fr_2fr]" : "md:grid-cols-[2fr_3fr]";
}

function SceneContent({ scene, activities }: { scene: Scene; activities: Activities }) {
    switch (scene.type) {
        case "narration":
            return <p className="max-w-prose whitespace-pre-line text-lg leading-relaxed">{keepPunctuation(scene.text)}</p>;

        case "event":
            return (
                <EventsPanel
                    panel={{
                        id: scene.title,
                        title: scene.title,
                        date: scene.date,
                        place: scene.place,
                        description: keepPunctuation(scene.text),
                    }}
                />
            );

        case "question":
            if (!scene.answer) {
                return (
                    <SpeechBubble className="max-w-xl">
                        <p className="text-xl leading-snug">{keepPunctuation(scene.text)}</p>
                    </SpeechBubble>
                );
            }

            return (
                <details className="group max-w-xl">
                    <summary className="cursor-pointer list-none rounded-2xl outline-offset-4 focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
                        <SpeechBubble>
                            <p className="text-xl leading-snug">{keepPunctuation(scene.text)}</p>
                            <p className="mt-2 font-normal underline underline-offset-4 group-open:hidden">
                                Voir la réponse
                            </p>
                        </SpeechBubble>
                    </summary>

                    <SpeechBubble tail="top" className="ml-6 mt-6">
                        <p className="whitespace-pre-line font-normal leading-relaxed">{keepPunctuation(scene.answer)}</p>
                    </SpeechBubble>
                </details>
            );

        case "activity": {
            const Activity = activities[scene.activity];

            return (
                <div className="w-full">
                    <h2 className="mb-5 text-2xl font-medium tracking-tight">{scene.title}</h2>
                    <Activity />
                </div>
            );
        }
    }
}

export default function MangaPage({ rows, activities }: { rows: SceneRow[]; activities: Activities }) {
    return (
        <div className="flex flex-col gap-3">
            {rows.map((row, rowIndex) => (
                <div key={rowIndex} className={`grid gap-3 ${getColumns(row, rowIndex)}`}>
                    {row.map((scene, index) => (
                        <section
                            key={index}
                            className={`flex min-w-0 items-center border-[3px] border-ink p-5 sm:p-7 ${
                                scene.type === "question" ? screentone : ""
                            }`}
                        >
                            <SceneContent scene={scene} activities={activities} />
                        </section>
                    ))}
                </div>
            ))}
        </div>
    );
}
