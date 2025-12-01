import { Observable, Subject } from "rxjs";
import { GENERIC_CELL } from "./spreadsheet.constants";
import { Cell, CellId, SpreadsheetDataType } from "./spreadsheet.model";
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

    public static setData(data: SpreadsheetDataType): void {
        this.data = data;
        this.emit(data);
    }

    public static get(cellId: CellId): Cell {
        return this.data[cellId] ?? GENERIC_CELL;
    }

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

    public static reset(): void {
        this.data = {};
        this.emit(this.data);
    }

    public static observable(): Observable<SpreadsheetDataType> {
        return this.dataSubject.asObservable();
    }

    private static emit(data: SpreadsheetDataType): void {
        this.dataSubject.next(data);
    }
}
