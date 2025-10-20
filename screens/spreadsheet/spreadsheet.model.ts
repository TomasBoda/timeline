export type CellId = `${string}${number}`;

export interface CellCoords {
    ri: number;
    ci: number;
}

export interface Cell {
    formula: string;
}
