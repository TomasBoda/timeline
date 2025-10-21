import { Subject, Observable } from "rxjs";
import {
    Cell,
    CellId,
    SpreadsheetEvent,
    SpreadsheetAction,
} from "./spreadsheet.model";

export class SpreadsheetData {
    private static data: Record<CellId, Cell> = {};
    private static eventSubject = new Subject<SpreadsheetEvent>();

    public static get(cellId: CellId): Cell {
        const cell = this.data[cellId] ?? { formula: "" };
        return cell;
    }

    public static update(cellId: CellId, cell: Partial<Cell>): void {
        if (!this.data[cellId]) {
            this.data[cellId] = { formula: "", ...cell };
        }

        this.data[cellId] = { ...this.data[cellId], ...cell };

        this.emit({
            cellId,
            action: "update",
            cellData: SpreadsheetData.get(cellId),
        });
    }

    public static delete(cellId: CellId): void {
        const cellData = this.data[cellId];
        delete this.data[cellId];

        this.emit({ cellId, action: "delete", cellData });
    }

    public static clear(): void {
        this.data = {};
    }

    public static observable(): Observable<SpreadsheetEvent> {
        return this.eventSubject.asObservable();
    }

    private static emit(event: SpreadsheetEvent): void {
        this.eventSubject.next(event);

        console.log("log:", event.action.toUpperCase(), SpreadsheetData.data);
    }
}
