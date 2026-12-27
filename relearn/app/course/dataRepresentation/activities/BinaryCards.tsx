"use client";

import { useState } from "react";

const CARD_VALUES = [8, 4, 2, 1];
const TARGET = 13;

/** Former un nombre avec quatre cartes visibles ou retournées. */
export default function BinaryCards() {
    const [value, setValue] = useState(0);

    return (
        <div>
            <p className="max-w-prose leading-relaxed">
                Chaque carte est visible ou retournée. Forme le nombre {TARGET}, puis cherche
                jusqu&apos;où on peut compter avec ces quatre cartes.
            </p>

            <div className="mt-6 grid max-w-md grid-cols-4 gap-3">
                {CARD_VALUES.map((card) => {
                    const isVisible = (value & card) !== 0;

                    return (
                        <button
                            key={card}
                            type="button"
                            aria-pressed={isVisible}
                            aria-label={`Carte ${card}`}
                            onClick={() => setValue((current) => current ^ card)}
                            className="cursor-pointer outline-offset-4 focus-visible:outline-2"
                        >
                            <span className={`flex aspect-[3/4] items-center justify-center border-2 border-ink text-4xl font-medium ${isVisible ? "bg-paper" : "bg-ink"}`}>
                                {isVisible && card}
                            </span>
                            <span className="mt-2 block text-xl tabular-nums">{isVisible ? 1 : 0}</span>
                        </button>
                    );
                })}
            </div>

            <p aria-live="polite" className="mt-6 text-lg">
                {value.toString(2).padStart(4, "0")} en binaire vaut {value}.
                {value === TARGET && " Bravo, c'est bien 8 + 4 + 1."}
                {value === 15 && " C'est le maximum : de 0 à 15, soit 16 nombres."}
            </p>
        </div>
    );
}
