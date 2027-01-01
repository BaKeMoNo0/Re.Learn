"use client";

import Link from "next/link";

import type { Course } from "@/content/course.types";
import useAttachments from "../../folio/features/attachments/useAttachments";
import useProgress from "../../_progress/useProgress";
import Roadmap, { type RoadmapStep } from "./roadmap/Roadmap";

type Props = {
    course: Omit<Course, "steps">;
    steps: Omit<RoadmapStep, "pageCount">[];
};

/** Page d'un cours : sa question, la carte des étapes, puis le titre et la réponse une fois terminé. */
export default function CourseMap({ course, steps }: Props) {
    const { completed, revealed, markRevealed, reset } = useProgress(course.id);
    const { getAttachedPageIds } = useAttachments();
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
                        {course.nextQuestion && (
                            <p className="mt-4 max-w-prose text-lg leading-relaxed">{course.nextQuestion}</p>
                        )}
                    </div>
                ) : (
                    <p className="mt-6 max-w-prose text-lg leading-relaxed">
                        Chaque étape apporte un morceau de la réponse. Termine une étape pour découvrir la suivante.
                    </p>
                )}

                <p className="mt-6">
                    {count} étape{count > 1 && "s"} terminée{count > 1 && "s"} sur {isFinished ? steps.length : "?"}.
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
                    steps={steps.map((step) => ({
                        ...step,
                        pageCount: getAttachedPageIds({ courseId: course.id, stepId: step.id }).length,
                    }))}
                    completed={count}
                    baseHref={`/course/${course.id}`}
                    goal={course.title}
                    reveal={revealed !== null && revealed < count}
                    onRevealed={markRevealed}
                />
            </div>
        </main>
    );
}
