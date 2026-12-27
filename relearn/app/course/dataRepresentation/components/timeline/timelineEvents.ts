import { TimelineEvent } from "./TimelineEvent";

import sumerImage from "@/public/images/timeline/abaques/jeton2.png";
import salamineImage from "@/public/images/timeline/abaques/salamine.jpg";
import romanImage from "@/public/images/timeline/abaques/romain.jpg"
import suanpanImage from "@/public/images/timeline/abaques/suanpan.png"
import sorobanImage from "@/public/images/timeline/abaques/soroban.jpg"

export const timelineEvents: TimelineEvent[] = [
    {
        id: "abaque",
        date: "Vers 2700 av. J.-C. – XVe siècle",
        title: "Abaques",
        description: "Des instruments différents pour répondre à un même besoin : faciliter le calcul.",
        details: {
            title: "Compter, partout, depuis des millénaires",
            introduction: "Bien avant les machines à calculer, différentes civilisations ont développé des instruments pour organiser les nombres et faciliter les opérations.",

            sections: [
                {
                    text: "Durant cette longue période, le papier est cher et rare.\n En Europe, les chiffres arabes ne sont pas encore connus, on utilise encore les chiffres romains qui ne sont pas adaptés pour les calculs."
                }
            ],

            panels: [
                {
                    id: "sumer",
                    date: "Vers 2700–2300 av. J.-C.",
                    place: "Mésopotamie · Sumer",
                    title: "Les abaques à jetons",
                    description: "Des jetons sont placés dans des colonnes pour représenter les nombres.",
                    image: sumerImage,
                    speech: "Organiser les nombres pour faciliter les calculs.",
                },
                {
                    id: "salamis",
                    date: "Ve siècle av. J.-C.",
                    place: "Grèce antique",
                    title: "La table de Salamine",
                    description: "Une table de comptage en marbre sur laquelle on déplace des jetons.",
                    image: salamineImage,
                    imageAlt: "Table de comptage de Salamine",
                },
                {
                    id: "roman",
                    date: "Ve–IIe siècle av. J.-C.",
                    place: "Empire romain",
                    title: "L'abaque portatif",
                    description: "Un instrument compact avec des billes coulissantes.",
                    image: romanImage,
                    imageAlt: "Abaque romain portatif",
                    speech: "Le calcul devient transportable.",
                },
                {
                    id: "chinese",
                    date: "XIe siècle",
                    place: "Chine",
                    title: "Le Suanpan",
                    description: "Un boulier constitué de tiges et de boules mobiles.",
                    image: suanpanImage,
                    imageAlt: "Boulier chinois Suanpan",
                },
                {
                    id: "japanese",
                    date: "XVe siècle",
                    place: "Japon",
                    title: "Le Soroban",
                    description: "Une adaptation japonaise du boulier, encore utilisée aujourd'hui.",
                    image: sorobanImage,
                    imageAlt: "Boulier japonais Soroban",
                    speech: "Le principe perdure encore aujourd'hui !",
                }
            ],

            closingNote: "Pendant des millénaires, les instruments évoluent lentement.\n Pourtant, le besoin reste le même : calculer plus facilement et rapidement."
        },

        links: [
            "https://eskool.gitlab.io/1nsi/archis/histoire/abaques_bouliers",
            "https://lesbelleslettresblog.com/2022/05/24/denise-schmandt-besserat-et-les-jetons-dargile-de-mesopotamie-une-theorie-nouvelle-sur-lorigine-de-lecriture/",
            "https://youtu.be/lN0C1JY9KDw?si=lQYaOaqINSJzGXeR",
            "http://revue.sesamath.net/spip.php?article891",
            "https://hls-dhs-dss.ch/fr/articles/013753/2012-01-12/",
            "https://guernseydonkey.com/how-did-the-romans-do-the-calculations-necessary-for-construction-and-other-purposes-using-roman-numerals/",
            "https://fr.wikipedia.org/wiki/Abaque_(calcul)",
            "https://nunc.ch/domus/numeri-tempus/abaque-calcule-comme-un-grec/",

            "https://www.si.edu/spotlight/the-abacus-the-numeral-frame-and-counters/introduction",
            "https://www.whipplemuseum.cam.ac.uk/explore-whipple-collections/calculating-devices/tables",
            "https://plato.stanford.edu/entries/computing-history/",
            "https://www.unrv.com/culture/abacus.php"
        ]
    },
    {
        id: "pascaline",
        date: "1642",
        title: "La Pascaline",
        description: "Blaise Pascal construit une calculatrice mécanique.",
        image: "/images/timeline/Pascaline.jpg",
        details: {
            introduction: "Au XVIIe siècle, effectuer des calculs complexes est une tâche longue et répétitive.",
            sections: [
                {
                    title: "Automatiser le calcul",
                    text: "Blaise Pascal construit une machine mécanique permettant d'effectuer des additions et des soustractions."
                }
            ],
        },

        links: [
            "https://news.artnet.com/art-world/pascaline-early-arithmetic-machine-christies-sale-2687208"
        ]
    },
    {
        id: "binary",
        date: "1703",
        title: "Le système binaire",
        description: "Leibniz formalise le système de numération binaire.",
        details: {
            introduction: "Le système binaire repose sur deux symboles : 0 et 1.",
            sections: [
                {
                    title: "Une autre manière de compter",
                    text: "Leibniz présente les propriétés du système de numération binaire."
                }
            ],
        }
    }
];