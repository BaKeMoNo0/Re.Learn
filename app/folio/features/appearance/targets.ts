import type { Appearance } from "./appearance.types";
import type { AppearanceScope } from "./definitions";

/** Désigne un élément précis dont on peut lire ou modifier l'apparence. */
export type AppearanceTarget = {
    scope: AppearanceScope;
    id: string;
};

/** Clé sous laquelle l'apparence d'un élément est enregistrée. */
export function getAppearanceKey({ scope, id }: AppearanceTarget) {
    return `${scope}:${id}`;
}

/**
 * Seul endroit où les identifiants sont définis. Ils servent à la fois
 * à marquer les éléments dans le DOM et à retrouver leur apparence.
 */
export const targets = {
    folio: { scope: "folio", id: "folio-root" },
    pageNavigation: { scope: "page-navigation", id: "main-navigation" },
    sheet: (pageId: string) => ({ scope: "sheet", id: pageId }),
    toolbar: (group: keyof Appearance) => ({ scope: "floating-toolbar", id: group }),
} satisfies Record<
    string,
    AppearanceTarget | ((id: never) => AppearanceTarget)
>;
