import { CellCoords, CellId } from "./spreadsheet.model";

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace SpreadsheetUtils {
    export const colIndexToText = (index: number): string => {
        let column = "";
        index += 1;

        while (index > 0) {
            index--;
            column =
                String.fromCharCode((index % 26) + "A".charCodeAt(0)) + column;
            index = Math.floor(index / 26);
        }

        return column;
    };

    export const colTextToIndex = (text: string): number => {
        let index = 0;

        for (let i = 0; i < text.length; i++) {
            index = index * 26 + (text.charCodeAt(i) - "A".charCodeAt(0) + 1);
        }

        return index - 1;
    };

    export const cellCoordsToId = ({ ri, ci }: CellCoords): CellId => {
        const col = SpreadsheetUtils.colIndexToText(ci);
        const row = ri + 1;
        return `${col}${row}`;
    };

    export const cellIdToCoords = (cellId: CellId): CellCoords => {
        const match = cellId.match(/(\D+)(\d+)$/);

        if (!match) {
            throw new Error("Invalid CellId format");
        }

        const colPart = match[1];
        const rowPart = match[2];

        const ci = SpreadsheetUtils.colTextToIndex(colPart);
        const ri = Number(rowPart) - 1;

        return { ri, ci };
    };

    export const getSelectedCells = (start: CellId, end: CellId): CellId[] => {
        const startCoords = SpreadsheetUtils.cellIdToCoords(start);
        const endCoords = SpreadsheetUtils.cellIdToCoords(end);

        const cells: CellId[] = [];

        for (let ri = startCoords.ri; ri <= endCoords.ri; ri++) {
            for (let ci = startCoords.ci; ci <= endCoords.ci; ci++) {
                cells.push(SpreadsheetUtils.cellCoordsToId({ ri, ci }));
            }
        }

        return cells;
    };
}
