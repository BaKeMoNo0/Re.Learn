"use client";

import Link from "next/link";

import Roadmap from "../_components/roadmap/Roadmap";
import useProgress from "../_components/roadmap/useProgress";
import { dataRepresentation as course } from "./course";
import MachineIcon from "./MachineIcon";
import { steps } from "./steps";

const roadmapSteps = steps.map(({ id, name, role }) => ({
    id,
    name,
    role,
    icon: <MachineIcon id={id} />,
}));

export default function DataRepresentation() {
    const { completed, revealed, markRevealed, reset } = useProgress(course.id);
    const count = completed ?? 0;
    const isFinished = count >= steps.length;

    return (
        <main className="flex-1 bg-paper px-6 py-8 font-sans text-ink sm:px-12 sm:py-10">
            <Link href="/course" className="rounded-sm text-lg font-medium outline-offset-8 focus-visible:outline-2">
                Re.Learn
            </Link>

            <header className="mt-12 max-w-4xl">
                <h1 className="text-balance text-4xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-6xl">
                    {course.question}
                </h1>

                {isFinished ? (
                    <div className="mt-8 border-[3px] border-ink p-6 sm:p-8">
                        <p>Tu as découvert le titre de ce cours :</p>
                        <h2 className="mt-1 text-3xl font-medium tracking-tight sm:text-4xl">{course.title}</h2>
                        <p className="mt-5 max-w-prose text-lg leading-relaxed">{course.answer}</p>
                        <p className="mt-4 max-w-prose text-lg leading-relaxed">{course.nextQuestion}</p>
                    </div>
                ) : (
                    <p className="mt-6 max-w-prose text-lg leading-relaxed">
                        Chaque étape apporte un morceau de la réponse. Termine une étape pour découvrir la suivante.
                    </p>
                )}

                <p className="mt-6">
                    {count} étape{count > 1 && "s"} terminée{count > 1 && "s"} sur {count == steps.length ? "8" : "?"}.
                    {count > 0 && (
                        <button
                            type="button"
                            onClick={() => {
                                if (window.confirm("Effacer ta progression dans ce cours ?")) reset();
                            }}
                            className="ml-4 cursor-pointer rounded-sm underline underline-offset-4 outline-offset-4 focus-visible:outline-2"
                        >
                            Recommencer
                        </button>
                    )}
                </p>
            </header>

            <div className="mx-auto mt-14 max-w-6xl">
                <Roadmap
                    steps={roadmapSteps}
                    completed={count}
                    baseHref={course.href}
                    goal={course.title}
                    reveal={revealed !== null && revealed < count}
                    onRevealed={markRevealed}
                />
            </div>
        </main>
    );
}
