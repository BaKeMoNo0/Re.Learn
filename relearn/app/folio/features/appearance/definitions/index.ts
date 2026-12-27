import type { AppearanceDefinition } from "../appearance.types";

import { floatingToolbarDefinition } from "./floatingToolbar.definition";
import { folioDefinition } from "./folio.definition";
import { pageNavigationDefinition } from "./pageNavigation.definition";
import { sheetDefinition } from "./sheet.definition";

/**
 * Registre de tout ce qui est personnalisable.
 * Une ligne ici suffit pour déclarer un nouveau type d'élément.
 */
export const appearanceDefinitions = {
    "folio": folioDefinition,
    "sheet": sheetDefinition,
    "page-navigation": pageNavigationDefinition,
    "floating-toolbar": floatingToolbarDefinition,
} satisfies Record<string, AppearanceDefinition>;

export type AppearanceScope = keyof typeof appearanceDefinitions;

export function isAppearanceScope(value: string): value is AppearanceScope {
    return Object.hasOwn(appearanceDefinitions, value);
}
