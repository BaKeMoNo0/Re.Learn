"use client";

import { useId } from "react";
import useProgress from "../../../_progress/useProgress";
import Popover from "../../controls/Popover";
import { filePages } from "../pages/pageMoves";
import { updateFolio } from "../storage/useSavedFolio";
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

            <Popover id={menuId} title="Joindre cette page à un cours">
                <p className="mt-1 text-sm">Les étapes verrouillées ne sont pas proposées.</p>

                {courses.map((course) => (
                    <CourseSteps key={course.id} course={course} pageId={pageId} />
                ))}

                <div className="mt-5 border-t border-[#d5d5b5] pt-4">
                    <button
                        type="button"
                        disabled={attachmentCount === 0}
                        onClick={(event) => {
                            // À fermer d'abord : une fois la page rangée, ce bouton peut être
                            // désactivé, et le navigateur ignorerait popoverTargetAction.
                            event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover();
                            updateFolio((folio) => filePages(folio, [pageId]));
                        }}
                        className="rounded-lg bg-[#777b5b] px-4 py-2 text-white hover:bg-[#62664a]
                                   disabled:cursor-default disabled:opacity-40"
                    >
                        Ranger dans le cours
                    </button>
                    <p className="mt-2 text-sm">
                        La page quitte Folio. Pour la modifier, rouvre-la depuis son étape.
                    </p>
                </div>
            </Popover>
        </>
    );
}
