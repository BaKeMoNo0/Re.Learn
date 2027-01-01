import type { Course } from "@/content/course.types";
import { readAppearance } from "../../../folio/features/appearance/appearance.utils";
import type { Appearance } from "../../../folio/features/appearance/appearance.types";
import { targets } from "../../../folio/features/appearance/targets";
import type { StepReference } from "../../../folio/features/attachments/attachment.types";
import { isForStep } from "../../../folio/features/attachments/attachment.utils";
import type { Page } from "../../../folio/features/pages/page.types";
import type { PublishedFile } from "./publishedFiles";

/** Une page et son apparence : tout ce qu'il faut pour l'afficher. */
export type SheetContent = {
    page: Pick<Page, "content" | "format">;
    appearance: Appearance;
};

/**
 * Vrai si les deux feuilles s'affichent pareil. Les identifiants ne suffisent pas :
 * la première page de chaque Folio porte le même (page-1).
 */
export function isSameSheet(a: SheetContent, b: SheetContent) {
    return (
        a.page.content === b.page.content &&
        a.page.format === b.page.format &&
        JSON.stringify(a.appearance) === JSON.stringify(b.appearance)
    );
}

/** Les fiches publiées d'une étape. Présente dans deux fichiers, une fiche n'apparaît qu'une fois. */
export function getPublishedPages(files: PublishedFile[], step: StepReference): SheetContent[] {
    const sheets = files.flatMap(({ content }) => {
        if (!content) return [];

        const pages = [...content.pages, ...content.filedPages];

        return content.attachments
            .filter((attachment) => isForStep(attachment, step))
            .flatMap(({ pageId }) => pages.find(({ id }) => id === pageId) ?? [])
            .map((page) => ({
                // Le navigateur ne reçoit que ce qui s'affiche.
                page: { content: page.content, format: page.format },
                appearance: readAppearance(content.appearances, targets.sheet(page.id)),
            }));
    });

    return sheets.filter((sheet, index) => sheets.findIndex((other) => isSameSheet(other, sheet)) === index);
}

/** Les fichiers qui n'afficheront rien, et pourquoi : sans ça, ils seraient ignorés en silence. */
export function findUnusedFiles(files: PublishedFile[], course: Pick<Course, "id" | "steps">) {
    return files.flatMap(({ name, content }) => {
        if (!content) return [`${name} : ce n'est pas un fichier de Folio, ou il est abîmé.`];

        const isUsed = course.steps.some(({ id }) =>
            content.attachments.some((attachment) => isForStep(attachment, { courseId: course.id, stepId: id }))
        );

        return isUsed ? [] : [`${name} : aucune page n'est jointe à une étape de ce cours.`];
    });
}
