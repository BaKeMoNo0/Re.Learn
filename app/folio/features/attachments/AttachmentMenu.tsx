"use client";

import { useId } from "react";
import useProgress from "../../../_progress/useProgress";
import type { CourseOutline } from "./attachment.types";
import useAttachments from "./useAttachments";

type Props = {
    pageId: string;
    attachmentCount: number;
    courses: CourseOutline[];
    disabled: boolean;
};

function CourseSteps({ course, pageId }: { course: CourseOutline; pageId: string }) {
    const { completed } = useProgress(course.id);
    const { getAttachedPageIds, toggleAttachment } = useAttachments();

    // Une étape verrouillée reste secrète. Elle apparaît sans son nom si la page
    // y est déjà jointe (cours recommencé), pour pouvoir l'en retirer.
    const steps = course.steps
        .map(({ id, name }, index) => {
            const isUnlocked = index <= (completed ?? 0);

            return {
                id,
                isUnlocked,
                name: isUnlocked ? name : `Étape ${index + 1}, verrouillée`,
                isAttached: getAttachedPageIds({ courseId: course.id, stepId: id }).includes(pageId),
            };
        })
        .filter(({ isUnlocked, isAttached }) => isUnlocked || isAttached);

    return (
        <fieldset className="mt-4">
            <legend className="text-sm font-medium">{course.question}</legend>

            {steps.map(({ id, name, isAttached }) => (
                <label key={id} className="mt-2 flex cursor-pointer items-center gap-3">
                    <input
                        type="checkbox"
                        checked={isAttached}
                        onChange={() => toggleAttachment({ courseId: course.id, stepId: id, pageId })}
                        className="size-4 shrink-0 accent-[#777b5b]"
                    />
                    {name}
                </label>
            ))}
        </fieldset>
    );
}

/** Joint la page affichée à des étapes de cours. */
export default function AttachmentMenu({ pageId, attachmentCount, courses, disabled }: Props) {
    const menuId = useId();

    return (
        <>
            <button
                type="button"
                popoverTarget={menuId}
                disabled={disabled}
                className="rounded-full px-3 py-1 text-sm underline underline-offset-4 hover:bg-[#d8d9b8]
                           disabled:cursor-default disabled:opacity-30"
            >
                {attachmentCount === 0
                    ? "Joindre à un cours"
                    : `Jointe à ${attachmentCount} étape${attachmentCount > 1 ? "s" : ""} de cours`}
            </button>

            {/* popover : le navigateur gère l'ouverture, Échap et le clic en dehors. */}
            <div
                id={menuId}
                popover="auto"
                role="dialog"
                aria-label="Joindre cette page à un cours"
                className="m-auto max-h-[80vh] w-full max-w-sm overflow-y-auto rounded-xl border border-[#d5d5b5]
                           bg-[#ffffe3] p-6 text-base text-[#454536] shadow-xl backdrop:bg-black/20"
            >
                <h2 className="text-lg font-semibold">Joindre cette page à un cours</h2>
                <p className="mt-1 text-sm">Les étapes verrouillées ne sont pas proposées.</p>

                {courses.map((course) => (
                    <CourseSteps key={course.id} course={course} pageId={pageId} />
                ))}
            </div>
        </>
    );
}
