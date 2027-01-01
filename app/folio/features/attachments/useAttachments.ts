"use client";

import { reopenIfDetached } from "../pages/pageMoves";
import useSavedFolio, { updateFolio } from "../storage/useSavedFolio";
import type { Attachment, StepReference } from "./attachment.types";

function isForStep(attachment: Attachment, { courseId, stepId }: StepReference) {
    return attachment.courseId === courseId && attachment.stepId === stepId;
}

/** Joint la page à l'étape, ou l'en retire si elle y est déjà. */
function toggleAttachment(target: Attachment) {
    updateFolio((folio) => {
        const others = folio.attachments.filter(
            (attachment) => !(attachment.pageId === target.pageId && isForStep(attachment, target))
        );
        const wasAttached = others.length < folio.attachments.length;

        const attachments = wasAttached ? others : [...others, target];

        return reopenIfDetached({ ...folio, attachments }, target.pageId);
    });
}

export default function useAttachments() {
    const { attachments } = useSavedFolio();

    const getAttachedPageIds = (step: StepReference) =>
        attachments.filter((attachment) => isForStep(attachment, step)).map(({ pageId }) => pageId);

    return { getAttachedPageIds, toggleAttachment };
}
