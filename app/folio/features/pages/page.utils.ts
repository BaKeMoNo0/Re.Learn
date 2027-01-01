/** Première ligne non vide : elle sert de titre pour reconnaître une page dans une liste. */
export function getFirstLine(content: string) {
    return content.split("\n").find((line) => line.trim() !== "")?.trim() ?? "";
}
