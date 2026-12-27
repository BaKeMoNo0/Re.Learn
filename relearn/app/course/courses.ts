export type Course = {
    href: string;
    question: string;
    topic: string;
};

/** Dans l'ordre du parcours : chaque question prépare la suivante. */
export const courses: Course[] = [
    {
        href: "/course/dataRepresentation",
        question: "Pour quelle raison le premier ordinateur a-t-il été construit ?",
        topic: "Représentation des données",
    },
];
