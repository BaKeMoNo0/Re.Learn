import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { readFolioContent, type FolioContent } from "../../../folio/features/storage/savedFolio";

/** Un fichier téléchargé depuis Folio, puis déposé dans content/<cours>/pages. */
export type PublishedFile = {
    name: string;
    /** null si le fichier est illisible. */
    content: FolioContent | null;
};

/**
 * Lit les fiches publiées d'un cours, dans l'ordre des noms de fichiers.
 * Côté serveur seulement. La lecture est synchrone pour que Next l'intègre à la
 * page pendant le build : le site en ligne n'a plus besoin des fichiers.
 */
export function readPublishedFiles(courseId: string): PublishedFile[] {
    const folder = path.join(process.cwd(), "content", courseId, "pages");

    if (!existsSync(folder)) return [];

    return readdirSync(folder)
        .filter((name) => name.endsWith(".json"))
        .sort()
        .map((name) => ({
            name,
            content: readFolioContent(readFileSync(path.join(folder, name), "utf8")),
        }));
}
