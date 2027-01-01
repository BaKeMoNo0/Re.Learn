"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import useProgress from "../../_progress/useProgress";
import PublishedPages from "./pages/PublishedPages";
import type { SheetContent } from "./pages/published.utils";
import StepPages from "./pages/StepPages";

type Props = {
    courseId: string;
    stepId: string;
    index: number;
    isLast: boolean;
    name: string;
    date: string;
    finding: string;
    publishedSheets: SheetContent[];
    icon: ReactNode;
    /** Contenu de l'étape, affiché seulement si elle est débloquée. */
    children: ReactNode;
};

// Lignes de vitesse derrière la machine, comme sur une case d'ouverture.
const speedLines =
    "bg-[repeating-conic-gradient(from_0deg_at_72%_50%,color-mix(in_srgb,var(--ink)_16%,transparent)_0deg_1.2deg,transparent_1.2deg_6deg)]";

export default function CourseStep({
    courseId, stepId, index, isLast, name, date, finding, publishedSheets, icon, children,
}: Props) {
    const { completed, completeStep } = useProgress(courseId);
    const courseHref = `/course/${courseId}`;

    return (
        <main className="flex-1 bg-paper px-4 py-8 font-sans text-ink sm:px-12 sm:py-10">
            <div className="mx-auto max-w-5xl">
                <Link href={courseHref} className="rounded-sm text-lg font-medium outline-offset-8 focus-visible:outline-2">
                    Retour à la carte
                </Link>

                {/* La progression n'est connue que dans le navigateur. */}
                {completed !== null && index > completed && (
                    <p className="mt-16 max-w-prose text-2xl leading-snug">
                        Cette étape est encore verrouillée. Termine d&apos;abord les précédentes.
                    </p>
                )}

                {completed !== null && index <= completed && (
                    <article className="mt-8 flex flex-col gap-3">
                        <header className={`grid items-center gap-6 border-[3px] border-ink p-6 sm:grid-cols-[3fr_2fr] sm:p-10 ${speedLines}`}>
                            <div className="justify-self-start bg-paper p-4">
                                <p className="text-lg">{date}</p>
                                <h1 className="mt-1 text-4xl font-medium leading-none tracking-[-0.03em] sm:text-6xl">
                                    {name}
                                </h1>
                            </div>
                            <div className="justify-self-center rounded-full border-[3px] border-ink bg-paper p-7">
                                {icon}
                            </div>
                        </header>

                        {children}

                        <footer className="bg-ink p-6 text-paper sm:p-10">
                            <h2 className="text-lg">Ce qu&apos;on retient</h2>
                            <p className="mt-2 max-w-3xl text-2xl font-medium leading-snug tracking-tight">{finding}</p>

                            <Link
                                href={courseHref}
                                onClick={() => completeStep(index)}
                                className="mt-8 inline-block border-2 border-paper px-5 py-3 text-lg font-medium outline-offset-4 hover:bg-paper hover:text-ink focus-visible:outline-2"
                            >
                                {index < completed
                                    ? "Retour à la carte"
                                    : isLast ? "Découvrir le titre du cours" : "Terminer et débloquer la suite"}
                            </Link>
                        </footer>

                        <PublishedPages sheets={publishedSheets} />
                        <StepPages courseId={courseId} stepId={stepId} publishedSheets={publishedSheets} />
                    </article>
                )}
            </div>
        </main>
    );
}
