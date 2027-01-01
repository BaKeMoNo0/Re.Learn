import type { Course, Step } from "@/content/course.types";

/** Une étape de cours, désignée par les identifiants de content/. */
export type StepReference = {
    courseId: string;
    stepId: string;
};

/** Joint une page du Folio à une étape. C'est un lien, pas une copie : la page reste unique. */
export type Attachment = StepReference & {
    pageId: string;
};

/** Ce que Folio connaît d'un cours : de quoi proposer ses étapes. */
export type CourseOutline = Pick<Course, "id" | "question"> & {
    steps: Pick<Step, "id" | "name">[];
};
