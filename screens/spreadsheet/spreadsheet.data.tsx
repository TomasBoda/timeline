import { Observable, Subject } from "rxjs";
import { GENERIC_CELL } from "./spreadsheet.constants";
import { Cell, CellId, SpreadsheetDataType } from "./spreadsheet.model";

/**
 * Class that holds the spreadsheet cells and their contents (formula, styling, ...)
 */
export class SpreadsheetData {
    // object holding the spreadsheet data
    private static data: SpreadsheetDataType = {};
    // rxjs data subject that emits changes to the spreadsheet data
    private static dataSubject = new Subject<SpreadsheetDataType>();

    /**
     * Returns the data of a single cell
     * @param cellId cell ID to retrieve data for
     * @returns cell's data
     */
    public static get(cellId: CellId): Cell {
        return this.data[cellId] ?? GENERIC_CELL;
    }

    /**
     * Updates the data of a single cell and emits changes
     * @param cellId cell ID to update data for
     * @param cell new cell data
     */
    public static update(cellId: CellId, cell: Partial<Cell>): void {
        if (!this.data[cellId]) {
            this.data[cellId] = { ...GENERIC_CELL, ...cell };
        }

        if (cell.formula === "") {
            delete this.data[cellId];
        } else {
            this.data[cellId] = { ...this.data[cellId], ...cell };
        }

        this.emit(this.data);
    }

    /**
     * Returns the current spreadsheet data
     * @returns current spreadsheet data
     */
    public static getData() {
        return this.data;
    }

    /**
     * Sets the spreadsheet data (overrides existing data) and emits changes
     * @param data new spreadsheet data
     */
    public static setData(data: SpreadsheetDataType): void {
        this.data = data;
        this.emit(data);
    }

    /**
     * Clears the spreadsheet data and emits changes
     */
    public static reset(): void {
        this.data = {};
        this.emit(this.data);
    }

    /**
     * Observable that emits changes to the spreadsheet data
     * @returns observable object
     */
    public static observable(): Observable<SpreadsheetDataType> {
        return this.dataSubject.asObservable();
    }

    /**
     * Emits changes to the spreadsheet data
     * @param data data to emit
     */
    private static emit(data: SpreadsheetDataType): void {
        this.dataSubject.next(data);
    }
}
