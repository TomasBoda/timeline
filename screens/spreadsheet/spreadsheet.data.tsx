import { Observable, Subject } from "rxjs";
import { GENERIC_CELL } from "./spreadsheet.constants";
import { Cell, CellId, SpreadsheetDataType } from "./spreadsheet.model";

// structure that holds the spreadsheet cells and their contents
// uses rxjs to emit changes to the spreadsheet cells
export class SpreadsheetData {
    private static data: SpreadsheetDataType = {};
    private static dataSubject = new Subject<SpreadsheetDataType>();

    public static init(data: SpreadsheetDataType): void {
        this.data = data;
        this.emit(data);
    }

    public static getData() {
        return this.data;
    }

    // overrides the spreadsheet data and emits changes
    public static setData(data: SpreadsheetDataType): void {
        this.data = data;
        this.emit(data);
    }

    // returns single cell's data
    public static get(cellId: CellId): Cell {
        return this.data[cellId] ?? GENERIC_CELL;
    }

    // updates single cell's data and emits changes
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

    // clears the spreadsheet data and emits changes
    public static reset(): void {
        this.data = {};
        this.emit(this.data);
    }

    // returns the data subject as observable for subscribers
    public static observable(): Observable<SpreadsheetDataType> {
        return this.dataSubject.asObservable();
    }

    // emits spreadsheet changes to the data subject
    private static emit(data: SpreadsheetDataType): void {
        this.dataSubject.next(data);
    }
}
