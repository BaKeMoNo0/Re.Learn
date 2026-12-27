"use client";

import { useState } from "react";

const BIT_VALUES = [128, 64, 32, 16, 8, 4, 2, 1];

/** Titre de l'accueil : le nombre affiché est celui formé par les huit bits. */
export default function StartFromZero() {
    const [value, setValue] = useState(0);

    return (
        <div>
            <h1 className="text-[clamp(2.5rem,11vw,9rem)] font-medium -ml-[0.07em] leading-none tracking-[-0.035em]">
                Repartir de{" "}
                <output className="tabular-nums">{value}</output>
            </h1>

            <div
                role="group"
                aria-label="Nombre en binaire, sur huit bits"
                className="mt-10 grid max-w-xl grid-cols-8 gap-1.5 sm:mt-14 sm:gap-2"
            >
                {BIT_VALUES.map((bit) => {
                    const isOn = (value & bit) !== 0;

                    return (
                        <button
                            key={bit}
                            type="button"
                            aria-pressed={isOn}
                            aria-label={`Bit de valeur ${bit}`}
                            onClick={() => setValue((current) => current ^ bit)}
                            className="group cursor-pointer text-center outline-none"
                        >
                            <span
                                className={`block aspect-square rounded-sm border-2 border-current transition-colors
                                    group-focus-visible:outline-2 group-focus-visible:outline-offset-4
                                    motion-reduce:transition-none ${
                                    isOn ? "bg-current" : "group-hover:bg-current/15"
                                }`}
                            />
                            <span className="mt-2 block text-xs tabular-nums sm:text-sm">
                                {bit}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
