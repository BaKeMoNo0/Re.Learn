"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { CourseOutline } from "../features/attachments/attachment.types";
import useAttachments from "../features/attachments/useAttachments";
import { filePages } from "../features/pages/pageMoves";
import { updateFolio } from "../features/storage/useSavedFolio";

type Props = {
    courses: CourseOutline[];
    /** Page affichée. */
    pageId: string;
};

const linkStyle =
    "rounded-xl border border-[#d5d5b5] bg-[#ffffe3] px-4 py-2.5 text-sm text-[#454536] shadow-lg hover:bg-[#eeeed7]";

/** Retour vers l'étape d'où l'on vient. StepPages l'indique dans l'adresse : /folio?course=…&step=… */
export default function BackToStep({ courses, pageId }: Props) {
    const params = useSearchParams();
    const { getAttachedPageIds } = useAttachments();

    const course = courses.find(({ id }) => id === params.get("course"));
    const step = course?.steps.find(({ id }) => id === params.get("step"));

    if (!course || !step) return null;

    const href = `/course/${course.id}/${step.id}`;
    const isAttached = getAttachedPageIds({ courseId: course.id, stepId: step.id }).includes(pageId);

    return (
        <nav aria-label="Retour au cours" className="fixed left-4 top-4 z-50 flex flex-wrap gap-2">
            <Link href={href} className={linkStyle}>
                <span aria-hidden="true">← </span>
                Revenir à l&apos;étape : {step.name}
            </Link>

            {isAttached && (
                <Link
                    href={href}
                    onClick={() => updateFolio((folio) => filePages(folio, [pageId]))}
                    className={linkStyle}
                >
                    Ranger la page et revenir
                </Link>
            )}
        </nav>
    );
}
