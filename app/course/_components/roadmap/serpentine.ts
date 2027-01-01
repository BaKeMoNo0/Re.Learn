/** Position en % de la largeur et de la hauteur de la carte. */
export type Point = { x: number; y: number };

const COLUMNS = [16, 50, 84]; // % de la largeur, symétriques pour que les virages tombent d'aplomb
const ROW_HEIGHT = 15.5; // rem : la place d'un rond et de son texte
const NODE_LEVEL = 0.42; // hauteur du nœud dans sa ligne, de 0 (haut) à 1 (bas)
const MIDDLE_RISE = 0.15; // les nœuds du milieu sont un peu plus hauts : le chemin ondule

/** Place les nœuds en serpentin : une ligne sur deux se lit de droite à gauche. */
export function getSerpentine(nodeCount: number): { points: Point[]; height: number } {
    const rowCount = Math.ceil(nodeCount / COLUMNS.length);
    const lastColumn = COLUMNS.length - 1;

    const points = Array.from({ length: nodeCount }, (_, index) => {
        const row = Math.floor(index / COLUMNS.length);
        const rank = index % COLUMNS.length;
        const column = row % 2 === 0 ? rank : lastColumn - rank;

        const isMiddle = column > 0 && column < lastColumn;
        const level = NODE_LEVEL - (isMiddle ? MIDDLE_RISE : 0);

        return { x: COLUMNS[column], y: ((row + level) / rowCount) * 100 };
    });

    return { points, height: rowCount * ROW_HEIGHT };
}

/** Tracé SVG (courbe de Bézier) entre deux nœuds qui se suivent. */
export function getSegment(from: Point, to: Point) {
    // Même colonne : c'est un virage, et la courbe passe par l'extérieur de la carte.
    const isTurn = from.x === to.x;
    const bend = isTurn ? (from.x > 50 ? 104 : -4) : (from.x + to.x) / 2;

    return `M ${from.x} ${from.y} C ${bend} ${from.y} ${bend} ${to.y} ${to.x} ${to.y}`;
}
