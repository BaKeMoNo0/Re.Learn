"use client";

import { useState } from "react";

const CARDS = 5;
const HOLES = 8;
const REPEATS = 3;

/** Percer les cartes d'un métier et voir le motif se répéter sur le tissu. */
export default function PunchCards() {
    const [holes, setHoles] = useState<boolean[]>(() => Array(CARDS * HOLES).fill(false));

    const toggle = (index: number) =>
        setHoles((current) => current.map((hole, i) => (i === index ? !hole : hole)));

    return (
        <div>
            <p className="max-w-prose leading-relaxed">
                Chaque ligne est une carte. Perce un trou pour lever un fil, puis essaie de changer
                une seule ligne du motif : combien de cartes dois-tu refaire ?
            </p>

            <div className="mt-6 grid items-start gap-8 md:grid-cols-[2fr_3fr]">
                <div className="flex flex-col gap-2">
                    {Array.from({ length: CARDS }, (_, card) => (
                        <div
                            key={card}
                            role="group"
                            aria-label={`Carte ${card + 1}`}
                            className="grid grid-cols-8 border-2 border-ink p-1"
                        >
                            {Array.from({ length: HOLES }, (_, hole) => {
                                const index = card * HOLES + hole;

                                return (
                                    <button
                                        key={hole}
                                        type="button"
                                        aria-pressed={holes[index]}
                                        aria-label={`Trou ${hole + 1}`}
                                        onClick={() => toggle(index)}
                                        className="group flex aspect-square cursor-pointer items-center justify-center outline-offset-0 focus-visible:outline-2"
                                    >
                                        <span className={`size-3/5 rounded-full border-2 border-ink ${holes[index] ? "bg-ink" : "group-hover:bg-ink/20"}`} />
                                    </button>
                                );
                            })}
                        </div>
                    ))}
                </div>

                <div role="img" aria-label="Tissu obtenu : le motif des cartes, répété" className="grid grid-cols-[repeat(24,1fr)] border-2 border-ink">
                    {Array.from({ length: CARDS * REPEATS }, (_, line) =>
                        Array.from({ length: HOLES * REPEATS }, (_, thread) => (
                            <span
                                key={`${line}-${thread}`}
                                className={`aspect-square ${holes[(line % CARDS) * HOLES + (thread % HOLES)] ? "bg-ink" : "bg-ink/10"}`}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
