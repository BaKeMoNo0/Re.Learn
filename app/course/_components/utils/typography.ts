/** Espaces insécables du français : évite un « ? » ou un « : » seul en début de ligne. */
export function keepPunctuation(text: string) {
    return text.replace(/ (?=[?!:;»])/g, "\u00a0").replace(/« /g, "«\u00a0");
}
