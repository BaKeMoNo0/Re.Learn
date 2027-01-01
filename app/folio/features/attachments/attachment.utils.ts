import type { Attachment, StepReference } from "./attachment.types";

export function isForStep(attachment: Attachment, { courseId, stepId }: StepReference) {
    return attachment.courseId === courseId && attachment.stepId === stepId;
}
