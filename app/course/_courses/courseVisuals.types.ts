import type { ComponentType, ReactNode } from "react";

/** Ce que l'interface associe aux noms utilisés dans le contenu d'un cours. */
export type CourseVisuals<StepId extends string = string, ActivityId extends string = string> = {
    icons: Record<StepId, ReactNode>;
    activities: Record<ActivityId, ComponentType>;
};
