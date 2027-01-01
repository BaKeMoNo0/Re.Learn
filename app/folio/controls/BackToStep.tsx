"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { CourseOutline } from "../features/attachments/attachment.types";

/** Lien vers l'étape d'où l'on vient. StepPages l'indique dans l'adresse : /folio?course=…&step=… */
export default function BackToStep({ courses }: { courses: CourseOutline[] }) {
    const params = useSearchParams();
    const course = courses.find(({ id }) => id === params.get("course"));
    const step = course?.steps.find(({ id }) => id === params.get("step"));

    if (!course || !step) return null;

    return (
        <Link
            href={`/course/${course.id}/${step.id}`}
            className="fixed left-4 top-4 z-50 rounded-xl border border-[#d5d5b5] bg-[#ffffe3] px-4 py-2.5
                       text-sm text-[#454536] shadow-lg hover:bg-[#eeeed7]"
        >
            <span aria-hidden="true">← </span>
            Revenir à l&apos;étape : {step.name}
        </Link>
    );
}
