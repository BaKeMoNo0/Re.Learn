import type { MangaRow } from "../_components/manga/manga.types";
import BinaryCards from "./activities/BinaryCards";
import PunchCards from "./activities/PunchCards";
import type { MachineId } from "./MachineIcon";

export type Step = {
    id: MachineId;
    name: string;
    date: string;
    /** Ce que la machine sait faire : affiché sur la carte. */
    role: string;
    rows: MangaRow[];
    /** Ce que l'étape apporte à la question de départ. */
    finding: string;
};

export const steps: Step[] = [
    {
        id: "pascaline",
        name: "La Pascaline",
        date: "1642",
        role: "Calculer",
        rows: [
            [
                { type: "narration", text: "Les ordinateurs actuels savent faire tellement de choses qu'il est difficile de dire ce qui les définit. Remontons donc à une époque où ils n'existaient pas." },
                { type: "event", date: "1642", title: "Blaise Pascal", text: "À peine sorti de l'adolescence, il conçoit une machine pour aider son père, qui passe ses journées à faire des comptes." },
            ],
            [{ type: "narration", text: "Sa machine effectue des calculs simples, comme des additions et des soustractions. C'est l'ancêtre de nos calculatrices." }],
            [
                { type: "question", text: "Quelle différence y a-t-il entre une calculatrice et un ordinateur ?", answer: "Une calculatrice simple est conçue pour une seule chose : calculer. Elle ne peut rien faire d'autre." },
                { type: "question", text: "Et les calculatrices récentes ?", answer: "Elles ne sont plus limitées au calcul, donc plus limitées à une seule tâche. La frontière devient floue." },
            ],
        ],
        finding: "La Pascaline calcule, mais on ne peut pas lui dire quoi faire d'autre. Calculer ne suffit pas pour être un ordinateur.",
    },
    {
        id: "jacquard",
        name: "Le métier Jacquard",
        date: "1801",
        role: "Donner des instructions",
        rows: [
            [
                { type: "narration", text: "Lyon, XVIIIᵉ siècle. Voici une machine qui, a priori, n'a rien à voir : le métier à tisser. Il tend des fils de chaîne pour y entrecroiser des fils de trame." },
                { type: "question", text: "Pourquoi s'y intéresser ?", answer: "La Pascaline calcule, mais on ne peut pas lui dire quoi calculer.\nLe métier à tisser ne calcule rien, mais on peut lui dire quoi faire." },
            ],
            [
                { type: "event", title: "Le dessin", text: "Le motif est reporté sur du papier quadrillé, la « mise en carte ». Chaque case indique si un fil doit être levé." },
                { type: "event", title: "Le semple", text: "La mise en carte sert à monter un harnais de cordes. Chaque corde est reliée à un groupe de fils." },
                { type: "event", title: "Le tireur de lacs", text: "Un ouvrier tire les cordes dans le bon ordre, ligne après ligne, pendant des heures. Une erreur, et l'étoffe est abîmée." },
            ],
            [
                { type: "narration", text: "Changer de motif oblige à démonter puis remonter le semple, parfois pendant plusieurs jours. Le motif est enfermé dans la machine, et un humain doit l'exécuter sans se tromper." },
                { type: "question", text: "Comment faire autrement ?" },
            ],
            [{ type: "activity", title: "Perce tes propres cartes", Activity: PunchCards }],
            [
                { type: "event", date: "1725", title: "Bouchon, le ruban perforé", text: "Un trou : l'aiguille passe et le fil est sélectionné. Pas de trou : elle est bloquée. Le motif est encodé sur un support." },
                { type: "question", text: "Avec un long ruban, comment modifier quelques lignes ?", answer: "Il faut refaire tout le ruban. C'est ce problème que Falcon va résoudre." },
            ],
            [
                { type: "event", date: "1728", title: "Falcon, les cartes", text: "Des cartes perforées reliées en chaîne : on peut en remplacer, en réordonner ou en réutiliser une seule." },
                { type: "event", date: "Vers 1745", title: "Vaucanson, l'automatisation", text: "Il cherche à reproduire mécaniquement les gestes du tireur de lacs et du tisseur." },
                { type: "event", date: "1801", title: "Jacquard, l'intégration", text: "Il réunit ces idées dans un métier fiable, qui se diffuse massivement. Il n'a pas tout inventé, mais il lui donne son nom." },
            ],
            [{ type: "narration", text: "Remarque la simplicité de l'instruction : il y a un trou, ou il n'y en a pas. La machine n'a aucune idée du motif qu'elle tisse." }],
        ],
        finding: "Un programme est une suite d'instructions simples, séparée de la machine. On change les cartes, pas le métier.",
    },
    {
        id: "babbage",
        name: "La machine analytique",
        date: "1834",
        role: "Programmer un calcul",
        rows: [
            [
                { type: "question", text: "Une machine qui calcule, une autre qui suit des instructions… Quelle idée commence à émerger ?", answer: "Donner des instructions à une machine à calculer, pour qu'elle enchaîne seule des suites d'opérations." },
                { type: "event", date: "1834", title: "Charles Babbage", text: "Inspiré par le métier Jacquard, il imagine une machine à calculer mécanique, prévue pour la vapeur, dont les données et les instructions sont sur des cartes perforées." },
            ],
            [{ type: "narration", text: "À cette époque, il n'y a ni réseau électrique ni électronique. Pourtant, ses plans séparent déjà la machine en deux parties, comme dans nos ordinateurs." }],
            [
                { type: "event", title: "Le magasin", text: "Des colonnes de roues dentées gardent les nombres avant et après les opérations. C'est l'équivalent de la mémoire." },
                { type: "event", title: "Le moulin", text: "Il reçoit les nombres du magasin, effectue l'opération et renvoie le résultat. C'est l'équivalent de l'unité de calcul du processeur." },
            ],
            [
                { type: "event", date: "1843", title: "Ada Lovelace", text: "Mathématicienne, elle publie un algorithme détaillé pour cette machine, souvent considéré comme le premier programme. Elle comprend aussi que la machine pourrait manipuler des symboles, et pas seulement des nombres." },
                { type: "question", text: "Comment écrire un programme pour une machine qui n'existe pas ?", answer: "En raisonnant sur ses plans. Aujourd'hui on fait souvent l'inverse : on lance une simulation sur ordinateur pour vérifier une théorie." },
            ],
            [{ type: "narration", text: "La machine ne sera jamais achevée du vivant de Babbage : la mécanique de précision du XIXᵉ siècle et ses changements de plans successifs l'en empêchent." }],
        ],
        finding: "Une mémoire, une unité de calcul et un programme : l'architecture de l'ordinateur existe déjà sur le papier.",
    },
    {
        id: "analogique",
        name: "Le calcul analogique",
        date: "De l'Antiquité à 1930",
        role: "Représenter autrement",
        rows: [
            [
                { type: "narration", text: "Une autre famille de machines ne manipule aucun chiffre. Elle représente un problème par une grandeur physique (longueur, rotation, tension) qui évolue de la même façon que lui. On mesure, et on lit la solution." },
                { type: "question", text: "Connais-tu un objet analogique ?", answer: "Une montre à aiguilles : leur mouvement continu imite le passage du temps." },
            ],
            [
                { type: "question", text: "Une montre est-elle un calculateur ?", answer: "Non. Elle compte des oscillations à vitesse constante. Tu ne peux pas lui donner une heure de départ et une durée pour qu'elle trouve l'heure d'arrivée." },
                { type: "question", text: "Quand le devient-elle ?", answer: "Quand elle traite des données variables. Certaines montres d'aviateur ont une règle à calcul circulaire : on tourne la lunette pour calculer une vitesse ou une consommation." },
            ],
            [
                { type: "event", date: "IIᵉ ou Iᵉʳ siècle av. J.-C.", title: "La machine d'Anticythère", text: "Retrouvée dans une épave et remontée en 1901. Ses engrenages de bronze donnaient la position du Soleil et de la Lune, et les mois où guetter une éclipse. Son auteur reste inconnu." },
                { type: "event", date: "Années 1870", title: "Lord Kelvin", text: "Il fait construire une machine qui prédit les marées." },
                { type: "event", date: "Vers 1930", title: "Vannevar Bush", text: "Son analyseur différentiel résout des équations très longues à traiter à la main. Beaucoup y voient l'avenir du calcul." },
            ],
            [
                { type: "question", text: "Alors, pourquoi nos ordinateurs ne sont-ils pas analogiques ? Pense à la montre : jusqu'à quel point peut-on être précis ?", answer: "La précision dépend de la fabrication et de la lecture. Le jeu des engrenages, l'usure ou le bruit électrique faussent le résultat. Et beaucoup de ces machines ne traitent qu'un seul type de problème." },
                { type: "narration", text: "Analogique : la valeur varie sans interruption, avec une infinité d'intermédiaires.\n\nNumérique : la valeur est découpée en symboles séparés. Pour plus de précision, on ajoute des symboles." },
            ],
        ],
        finding: "Il faut représenter l'information par des symboles bien distincts plutôt que par une grandeur continue.",
    },
    {
        id: "binaire",
        name: "Binaire et logique",
        date: "1703 – 1937",
        role: "Coder et raisonner",
        rows: [
            [
                { type: "question", text: "Combien de symboles faut-il ? Dix, comme nos doigts ?", answer: "C'est possible : la Pascaline et la machine de Babbage comptent en décimal. Mais il faut distinguer dix états sans se tromper." },
                { type: "question", text: "Pourquoi moins de symboles aiderait-il ?", answer: "Imagine une tension entre 0 et 5 V. Avec dix niveaux très rapprochés, une petite perturbation change un chiffre en un autre. Avec deux, la marge est grande : le courant passe, ou ne passe pas." },
            ],
            [
                { type: "narration", text: "Jacquard le faisait déjà : un trou, ou pas de trou." },
                { type: "event", date: "1703", title: "Leibniz, compter", text: "Il décrit l'arithmétique binaire. Avec seulement 0 et 1, chaque position vaut le double de la précédente." },
            ],
            [{ type: "activity", title: "Compte avec quatre cartes", Activity: BinaryCards }],
            [{ type: "question", text: "On peut compter avec deux symboles. Mais peut-on raisonner ?" }],
            [
                { type: "event", date: "1854", title: "Boole, raisonner", text: "Il formalise une algèbre où une proposition est vraie ou fausse, et se combine avec ET, OU et NON." },
                { type: "event", date: "1937", title: "Shannon, construire", text: "Il montre que des circuits à relais peuvent réaliser ces opérations. La logique devient un circuit." },
            ],
        ],
        finding: "Deux symboles suffisent pour compter et pour raisonner, et un circuit électrique sait les manipuler.",
    },
    {
        id: "z3",
        name: "Le Z3",
        date: "1941",
        role: "Calculer en binaire",
        rows: [
            [
                { type: "question", text: "Peut-on construire une machine programmable en binaire ?" },
                { type: "event", date: "Mai 1941", place: "Berlin", title: "Konrad Zuse", text: "Cet ingénieur allemand achève le Z3, première machine programmable, binaire et entièrement automatique en état de marche. Elle sert notamment à des calculs de vibrations d'ailes d'avion." },
            ],
            [
                { type: "event", title: "Entrer", text: "On saisit les nombres en décimal. La machine les convertit en binaire." },
                { type: "event", title: "Calculer", text: "Elle travaille en virgule flottante et sait même représenter l'infini." },
                { type: "event", title: "Sortir", text: "Elle reconvertit le résultat en décimal." },
            ],
            [
                { type: "narration", text: "Le programme est toujours sur un film perforé. On en change sans toucher au câblage." },
                { type: "question", text: "Qu'est-ce qui la limite encore ?", answer: "Ses quelque 2 000 relais sont des pièces qui bougent : une multiplication prend environ 3 secondes. Et elle n'a pas d'instruction conditionnelle, du type « si… alors »." },
            ],
        ],
        finding: "Une machine binaire et programmable fonctionne. Mais ses pièces mobiles la ralentissent : il faut passer à l'électronique.",
    },
    {
        id: "eniac",
        name: "L'ENIAC",
        date: "1945",
        role: "Calculer électroniquement",
        rows: [
            [
                { type: "narration", text: "Pendant la Seconde Guerre mondiale, l'armée américaine a besoin de tables de tir. Elles sont calculées à la main, en grande partie par des femmes qu'on appelle les « computers »." },
                { type: "event", date: "Fin 1945", place: "États-Unis", title: "L'ENIAC", text: "Environ 18 000 tubes à vide remplacent les relais. La machine pèse près de 30 tonnes et effectue 5 000 additions par seconde. Six « computers » en deviennent les premières programmeuses." },
            ],
            [
                { type: "question", text: "Comment change-t-on de programme ?", answer: "En déplaçant des câbles et en réglant des interrupteurs. Cela peut prendre des jours." },
                { type: "question", text: "Cela ne te rappelle rien ?", answer: "Le semple ! Le programme est de nouveau enfermé dans la machine." },
            ],
            [{ type: "narration", text: "L'ENIAC calcule bien plus vite que le Z3, mais il compte en décimal, ses tubes tombent souvent en panne, et le recâblage fait perdre une partie du temps gagné." }],
        ],
        finding: "L'électronique apporte la vitesse. Reste à changer de programme aussi vite qu'on calcule.",
    },
    {
        id: "edvac",
        name: "L'EDVAC",
        date: "1945 – 1951",
        role: "Mémoriser le programme",
        rows: [
            [
                { type: "question", text: "Où ranger le programme pour le changer facilement et le lire aussi vite qu'on calcule ?", answer: "Dans la mémoire, avec les données." },
                { type: "event", date: "1945", title: "Le rapport sur l'EDVAC", text: "Von Neumann décrit cette idée dans un rapport, fruit d'un travail d'équipe avec notamment Eckert et Mauchly." },
            ],
            [
                { type: "event", title: "La mémoire", text: "Elle contient à la fois les données et les instructions." },
                { type: "event", title: "L'unité de calcul", text: "C'est le « moulin » de Babbage." },
            ],
            [
                { type: "event", title: "L'unité de commande", text: "Elle lit les instructions une à une." },
                { type: "event", title: "Les entrées et sorties", text: "Elles relient la machine au monde extérieur." },
            ],
            [
                { type: "narration", text: "Le « Baby » de Manchester est le premier à concrétiser l'idée, en 1948. L'EDVAC, lui, ne fonctionnera que vers 1951." },
                { type: "question", text: "À quoi sert encore le support perforé ?", answer: "Seulement à apporter le programme, un peu comme une clé USB. La machine le copie dans sa mémoire, puis l'exécute à vitesse électronique." },
            ],
        ],
        finding: "Le programme est enregistré en mémoire, comme les données. Pour changer de tâche, il suffit de changer le contenu de la mémoire.",
    },
];
