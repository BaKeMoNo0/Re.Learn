/** Une case de la planche. */
export type Scene<ActivityId extends string = string> =
    | { type: "narration"; text: string }
    | { type: "question"; text: string; answer?: string }
    | { type: "event"; title: string; text: string; date?: string; place?: string }
    /** Nom de l'activité : le composant associé est choisi par l'interface. */
    | { type: "activity"; title: string; activity: ActivityId };

/** Chaque ligne contient une à trois cases, qui se partagent la largeur. */
export type SceneRow<ActivityId extends string = string> = Scene<ActivityId>[];

export type Step<StepId extends string = string, ActivityId extends string = string> = {
    id: StepId;
    name: string;
    date: string;
    /** Ce que l'étape apporte, en un ou deux mots : affiché sur la carte. */
    role: string;
    rows: SceneRow<ActivityId>[];
    /** Ce que l'étape apporte à la question de départ. */
    finding: string;
};

export type Course<
    CourseId extends string = string,
    StepId extends string = string,
    ActivityId extends string = string,
> = {
    /** Sert aussi d'adresse (/course/id) et de clé de sauvegarde : ne pas le changer après coup. */
    id: CourseId;
    question: string;
    /** À omettre si le thème doit rester une surprise. */
    topic?: string;

    /** Révélés seulement quand toutes les étapes sont terminées. */
    title: string;
    answer: string;
    nextQuestion?: string;

    /** Dans l'ordre d'apprentissage. */
    steps: Step<StepId, ActivityId>[];
};
