"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import type { Course } from "../courses";

type Props = {
    courses: Course[];
};

const linkStyle =
    "underline decoration-2 underline-offset-8 decoration-current/25 transition-colors " +
    "hover:decoration-current rounded-sm outline-offset-8 focus-visible:outline-2 motion-reduce:transition-none";

/** Évite les retours à la ligne dans « a-t-il » et avant « ? ». */
function UnbrokenWords({ text }: { text: string }) {
    return text.replace(/ (?=[?!:;])/g, "\u00a0").split(" ").map((word, index) => (
        <Fragment key={index}>
            {index > 0 && " "}
            <span className="whitespace-nowrap">{word}</span>
        </Fragment>
    ));
}

/** Présente les cours un par un, sous la forme de la question qu'ils posent. */
export default function CourseQuestions({ courses }: Props) {
    const [index, setIndex] = useState(0);

    const { href, question, topic } = courses[index];
    const hasPrevious = index > 0;
    const hasNext = index < courses.length - 1;

    return (
        <>
            <div aria-live="polite">
                <p className="text-lg">{topic}</p>

                <h1 className="mt-6 max-w-6xl text-balance text-[clamp(2.25rem,7vw,6rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                    <UnbrokenWords text={question} />
                </h1>

                <Link
                    href={href}
                    className={`mt-10 inline-block text-2xl font-medium tracking-tight sm:mt-14 sm:text-3xl ${linkStyle}`}
                >
                    Chercher la réponse
                </Link>
            </div>

            {/* Inutile tant qu'il n'y a qu'un seul cours. */}
            {courses.length > 1 && (
                <nav aria-label="Autres questions" className="flex flex-wrap gap-x-10 gap-y-4 text-lg">
                    <button
                        type="button"
                        disabled={!hasPrevious}
                        onClick={() => setIndex(index - 1)}
                        className={`cursor-pointer disabled:cursor-default disabled:opacity-40 disabled:no-underline ${linkStyle}`}
                    >
                        Question précédente
                    </button>

                    <button
                        type="button"
                        disabled={!hasNext}
                        onClick={() => setIndex(index + 1)}
                        className={`cursor-pointer disabled:cursor-default disabled:opacity-40 disabled:no-underline ${linkStyle}`}
                    >
                        Question suivante
                    </button>
                </nav>
            )}
        </>
    );
}
