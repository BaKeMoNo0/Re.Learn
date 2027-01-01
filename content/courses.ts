import type { Course } from "./course.types";
import { dataRepresentation } from "./dataRepresentation/course";

/** Dans l'ordre du parcours : chaque question prépare la suivante. */
export const courses = [dataRepresentation];

export type CourseId = (typeof courses)[number]["id"];

export function findCourse(id: string): Course<CourseId> | undefined {
    return courses.find((course) => course.id === id);
}
