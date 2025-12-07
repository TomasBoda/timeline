export type CellId = `${string}${number}`;

export interface CellCoords {
    ri: number;
    ci: number;
}

export interface Cell {
    formula: string;
    color: string;
    background?: string;
    fontSize: number;
    bold: boolean;
    italic: boolean;
    underline: boolean;
    align: "left" | "center" | "right";
}

export type SpreadsheetDataType = Record<CellId, Cell>;

export type SpreadsheetConfigType = {
    resetCondition?: string;
    stopCondition?: string;
    pinnedCell?: CellId;
    aliases?: { [alias: string]: CellId };
};

export type SpreadsheetProjectType = {
    data: SpreadsheetDataType;
    config: SpreadsheetConfigType;
};
