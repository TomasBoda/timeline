export type CellId = `${string}${number}`;

export interface CellCoords {
    ri: number;
    ci: number;
}

export interface Cell {
    formula: string;
}

export type SpreadsheetAction = "update" | "delete";

export interface SpreadsheetEvent {
    cellId: CellId;
    action: SpreadsheetAction;
    cellData?: Cell;
}
