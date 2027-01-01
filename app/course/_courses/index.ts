import type { CourseId } from "@/content/courses";
import type { CourseVisuals } from "./courseVisuals.types";
import { dataRepresentationVisuals } from "./dataRepresentation";

export const courseVisuals: Record<CourseId, CourseVisuals> = {
    dataRepresentation: dataRepresentationVisuals,
};
