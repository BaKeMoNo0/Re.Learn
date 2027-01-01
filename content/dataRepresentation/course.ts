import type { Course } from "../course.types";
import { steps, type ActivityId, type StepId } from "./steps";

export const dataRepresentation: Course<"dataRepresentation", StepId, ActivityId> = {
    id: "dataRepresentation",
    question: "Quels concepts permettent de définir ce qu'est un ordinateur ?",
    title: "La représentation des données",
    answer:
        "Un ordinateur est une machine qui traite automatiquement des données en suivant " +
        "un programme enregistré dans sa mémoire, qu'on peut remplacer sans modifier la machine.",
    nextQuestion:
        "Données et instructions sont donc rangées sous la même forme : des 0 et des 1. " +
        "Alors, comment savoir ce que signifie 01000001 ?",
    steps,
};
