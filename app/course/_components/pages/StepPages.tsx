"use client";

import Link from "next/link";
import { targets } from "../../../folio/features/appearance/targets";
import useAppearance from "../../../folio/features/appearance/useAppearance";
import type { StepReference } from "../../../folio/features/attachments/attachment.types";
import useAttachments from "../../../folio/features/attachments/useAttachments";
import { getFirstLine } from "../../../folio/features/pages/page.utils";
import { openPage } from "../../../folio/features/pages/pageMoves";
import SheetView from "../../../folio/features/sheet/SheetView";
import useSavedFolio, { updateFolio } from "../../../folio/features/storage/useSavedFolio";
import { isSameSheet, type SheetContent } from "./published.utils";

type Props = StepReference & {
    /** Les fiches que tout le monde voit déjà au-dessus. */
    publishedSheets: SheetContent[];
};

const linkStyle = "cursor-pointer rounded-sm underline underline-offset-4 outline-offset-4 focus-visible:outline-2";

function EditLink({ href, pageId, name }: { href: string; pageId: string; name: string }) {
    return (
        <Link
            href={href}
            onClick={() => updateFolio((folio) => openPage(folio, pageId))}
            aria-label={`Modifier dans Folio : ${name}`}
            className={linkStyle}
        >
            Modifier dans Folio
        </Link>
    );
}

/** Les pages du Folio jointes à une étape, et la liste pour en choisir d'autres. */
export default function StepPages({ courseId, stepId, publishedSheets }: Props) {
    const { pages, filedPages } = useSavedFolio();
    // L'étape est dans l'adresse pour que Folio propose d'y revenir (BackToStep).
    const folioHref = `/folio?course=${courseId}&step=${stepId}`;
    const { getAppearance } = useAppearance();
    const { getAttachedPageIds, toggleAttachment } = useAttachments();

    const attachedIds = getAttachedPageIds({ courseId, stepId });
    const allPages = [...pages, ...filedPages];
    // Dans l'ordre où elles ont été jointes : ranger une page ne change pas sa place.
    const attachedSheets = attachedIds
        .flatMap((id) => allPages.find((page) => page.id === id) ?? [])
        .map((page) => ({
            page,
            appearance: getAppearance(targets.sheet(page.id)),
            name: getFirstLine(page.content) || "Page vide",
        }));

    // Publiée à l'identique, une page est déjà affichée au-dessus : ici, il ne reste que son lien.
    const isPublished = (sheet: SheetContent) => publishedSheets.some((published) => isSameSheet(published, sheet));
    const publishedOwn = attachedSheets.filter(isPublished);
    const privateSheets = attachedSheets.filter((sheet) => !isPublished(sheet));

    // Une page vierge n'a rien à montrer, mais il faut pouvoir la retirer si elle a été vidée après coup.
    const choices = allPages
        .map((page, index) => ({
            page,
            place: index < pages.length ? `page ${index + 1}` : "rangée",
            firstLine: getFirstLine(page.content),
        }))
        .filter(({ page, firstLine }) => firstLine !== "" || attachedIds.includes(page.id));

    return (
        <section aria-labelledby="step-pages-title" className="border-[3px] border-ink p-6 sm:p-10">
            <h2 id="step-pages-title" className="text-2xl font-medium tracking-tight">Mes fiches</h2>
            <p className="mt-1">Elles ne sont visibles que par toi, dans ce navigateur.</p>

            {privateSheets.length > 0 && (
                <ul className="mt-6 flex flex-wrap items-start gap-6">
                    {privateSheets.map(({ page, appearance, name }) => (
                        // Une feuille garde sa taille réelle : sur un petit écran, elle défile.
                        <li key={page.id} className="max-w-full">
                            <div className="overflow-x-auto">
                                <SheetView page={page} appearance={appearance} />
                            </div>
                            <p className="mt-2">
                                <EditLink href={folioHref} pageId={page.id} name={name} />
                            </p>
                        </li>
                    ))}
                </ul>
            )}

            {publishedOwn.length > 0 && (
                <div className="mt-6">
                    <p>Publiées dans les fiches du cours, donc visibles par tous :</p>
                    <ul className="mt-2 flex flex-col gap-1">
                        {publishedOwn.map(({ page, name }) => (
                            <li key={page.id} className="flex flex-wrap gap-x-4">
                                <span className="min-w-0 truncate font-medium">{name}</span>
                                <EditLink href={folioHref} pageId={page.id} name={name} />
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {choices.length === 0 ? (
                <p className="mt-6">
                    Tu n&apos;as pas encore écrit de fiche.{" "}
                    <Link href={folioHref} className={linkStyle}>En écrire une dans Folio</Link>
                </p>
            ) : (
                <details className="mt-6">
                    <summary className={`w-fit ${linkStyle}`}>Choisir mes fiches</summary>

                    <ul className="mt-4 flex max-w-xl flex-col gap-1">
                        {choices.map(({ page, place, firstLine }) => (
                            <li key={page.id}>
                                <label className="flex cursor-pointer items-center gap-3 py-1">
                                    <input
                                        type="checkbox"
                                        checked={attachedIds.includes(page.id)}
                                        onChange={() => toggleAttachment({ courseId, stepId, pageId: page.id })}
                                        className="size-5 shrink-0 accent-ink"
                                    />
                                    <span className="min-w-0 truncate">{firstLine || "Page vide"}</span>
                                    <span className="ml-auto shrink-0 text-sm">{place}</span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </details>
            )}
        </section>
    );
}
