/** Une étape de cours, désignée par les identifiants de content/. */
export type StepReference = {
    courseId: string;
    stepId: string;
};

/** Joint une page du Folio à une étape. C'est un lien, pas une copie : la page reste unique. */
export type Attachment = StepReference & {
    pageId: string;
};
