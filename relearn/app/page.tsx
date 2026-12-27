import Link from "next/link";
import StartFromZero from "./_home/StartFromZero";

/*
    Tu pars d'un problème à résoudre, tu découvres les connaissances dont tu as besoin,
    tu les étudies au moment où elles deviennent utiles, puis tu construis une solution.
    Le projet donne envie d'apprendre, le problème fait émerger le besoin,
    la fiche apporte les connaissances et l'implémentation permet de les maîtriser.
*/

const destinations = [
    {
        href: "/course",
        title: "Cours",
        description: "Comprendre d'où viennent les idées, une question à la fois.",
    },
    {
        href: "/folio",
        title: "Folio",
        description: "Écrire ses fiches sur des feuilles à son goût.",
    },
];

export default function Home() {
    return (
        <main
            className="flex flex-1 flex-col justify-between gap-16 bg-paper px-6 py-8 font-sans text-ink
                       sm:px-12 sm:py-10"
        >
            <p className="text-lg font-medium">Re.Learn</p>

            <div>
                <StartFromZero />

                <p className="mt-10 max-w-md text-lg leading-relaxed sm:mt-14">
                    Partir d&apos;un problème, apprendre ce qu&apos;il faut
                    pour le résoudre, puis construire la solution.
                </p>
            </div>

            <nav aria-label="Rubriques" className="grid gap-8 sm:grid-cols-2 sm:gap-12">
                {destinations.map(({ href, title, description }) => (
                    <Link
                        key={href}
                        href={href}
                        className="group rounded-sm outline-offset-8 focus-visible:outline-2"
                    >
                        <span className="text-3xl font-medium tracking-tight underline decoration-2 underline-offset-8 decoration-current/25 transition-colors group-hover:decoration-current motion-reduce:transition-none">
                            {title}
                        </span>
                        <span className="mt-4 block max-w-xs">{description}</span>
                    </Link>
                ))}
            </nav>
        </main>
    );
}
