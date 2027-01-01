"use client";

import Link from "next/link";
import { targets } from "../../../folio/features/appearance/targets";
import useAppearance from "../../../folio/features/appearance/useAppearance";
import type { StepReference } from "../../../folio/features/attachments/attachment.types";
import useAttachments from "../../../folio/features/attachments/useAttachments";
import { getFirstLine } from "../../../folio/features/pages/page.utils";
import { setActivePageId } from "../../../folio/features/pages/usePages";
import SheetView from "../../../folio/features/sheet/SheetView";
import useSavedFolio from "../../../folio/features/storage/useSavedFolio";

const linkStyle = "cursor-pointer rounded-sm underline underline-offset-4 outline-offset-4 focus-visible:outline-2";

/** Les pages du Folio jointes à une étape, et la liste pour en choisir d'autres. */
export default function StepPages({ courseId, stepId }: StepReference) {
    const { pages } = useSavedFolio();
    // L'étape est dans l'adresse pour que Folio propose d'y revenir (BackToStep).
    const folioHref = `/folio?course=${courseId}&step=${stepId}`;
    const { getAppearance } = useAppearance();
    const { getAttachedPageIds, toggleAttachment } = useAttachments();

    const attachedIds = getAttachedPageIds({ courseId, stepId });
    const attachedPages = pages.filter(({ id }) => attachedIds.includes(id));

    // Une page vierge n'a rien à montrer, mais il faut pouvoir la retirer si elle a été vidée après coup.
    const choices = pages
        .map((page, index) => ({ page, number: index + 1, firstLine: getFirstLine(page.content) }))
        .filter(({ page, firstLine }) => firstLine !== "" || attachedIds.includes(page.id));

    return (
        <section aria-labelledby="step-pages-title" className="border-[3px] border-ink p-6 sm:p-10">
            <h2 id="step-pages-title" className="text-2xl font-medium tracking-tight">Mes fiches</h2>
            <p className="mt-1">Elles ne sont visibles que par toi, dans ce navigateur.</p>

            {attachedPages.length > 0 && (
                <ul className="mt-6 flex flex-wrap items-start gap-6">
                    {attachedPages.map((page) => (
                        // Une feuille garde sa taille réelle : sur un petit écran, elle défile.
                        <li key={page.id} className="max-w-full">
                            <div className="overflow-x-auto">
                                <SheetView page={page} appearance={getAppearance(targets.sheet(page.id))} />
                            </div>
                            <Link
                                href={folioHref}
                                onClick={() => setActivePageId(page.id)}
                                aria-label={`Modifier dans Folio : ${getFirstLine(page.content) || "page vide"}`}
                                className={`mt-2 inline-block ${linkStyle}`}
                            >
                                Modifier dans Folio
                            </Link>
                        </li>
                    ))}
                </ul>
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
                        {choices.map(({ page, number, firstLine }) => (
                            <li key={page.id}>
                                <label className="flex cursor-pointer items-center gap-3 py-1">
                                    <input
                                        type="checkbox"
                                        checked={attachedIds.includes(page.id)}
                                        onChange={() => toggleAttachment({ courseId, stepId, pageId: page.id })}
                                        className="size-5 shrink-0 accent-ink"
                                    />
                                    <span className="min-w-0 truncate">{firstLine || "Page vide"}</span>
                                    <span className="ml-auto shrink-0 text-sm">page {number}</span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </details>
            )}
        </section>
    );
}
