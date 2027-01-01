import SheetView from "../../../folio/features/sheet/SheetView";
import type { SheetContent } from "./published.utils";

/** Les fiches d'une étape que tous les lecteurs peuvent voir. */
export default function PublishedPages({ sheets }: { sheets: SheetContent[] }) {
    if (sheets.length === 0) return null;

    return (
        <section aria-labelledby="published-pages-title" className="border-[3px] border-ink p-6 sm:p-10">
            <h2 id="published-pages-title" className="text-2xl font-medium tracking-tight">Fiches du cours</h2>

            <ul className="mt-6 flex flex-wrap items-start gap-6">
                {sheets.map((sheet, index) => (
                    // Une feuille garde sa taille réelle : sur un petit écran, elle défile.
                    <li key={index} className="max-w-full overflow-x-auto">
                        <SheetView {...sheet} />
                    </li>
                ))}
            </ul>
        </section>
    );
}
