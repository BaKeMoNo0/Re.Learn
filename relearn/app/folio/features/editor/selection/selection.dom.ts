import { isAppearanceScope } from "../../appearance/definitions";
import type { AppearanceTarget } from "../../appearance/targets";
import { elementTypes } from "./selection.types";
import type { ElementType, Selection } from "./selection.types";

/** Attributs à placer sur un élément pour le rendre sélectionnable. */
export function selectionAttributes(target: AppearanceTarget, elementType: ElementType) {
    return {
        "data-selection-scope": target.scope,
        "data-selection-id": target.id,
        "data-selection-type": elementType,
    };
}

/** À placer sur une zone dont les clics ne doivent rien sélectionner. */
export const selectionIgnore = { "data-selection-ignore": true };

/** Retrouve l'élément sélectionnable sur lequel l'utilisateur a cliqué. */
export function findSelection(clicked: Element, root: Element): Selection | null {
    if (clicked.closest("[data-selection-ignore]")) return null;

    const element = clicked.closest(
        "[data-selection-scope][data-selection-id][data-selection-type]"
    );

    if (!element) return null;

    // Ne pas sélectionner le Folio lorsqu'on clique
    // sur un enfant qui ne possède pas ses propres attributs.
    if (element === root && clicked !== root) return null;

    const scope = element.getAttribute("data-selection-scope");
    const id = element.getAttribute("data-selection-id");
    const elementType = elementTypes.find(
        (type) => type === element.getAttribute("data-selection-type")
    );

    if (!scope || !isAppearanceScope(scope) || !id || !elementType) return null;

    return { target: { scope, id }, elementType };
}
