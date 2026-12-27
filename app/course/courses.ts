import { dataRepresentation } from "./dataRepresentation/course";

export type Course = {
    href: string;
    question: string;
    /** À omettre si le thème doit rester une surprise. */
    topic?: string;
};

/** Dans l'ordre du parcours : chaque question prépare la suivante. */
export const courses: Course[] = [
    {
        href: dataRepresentation.href,
        question: dataRepresentation.question,
    },
];
