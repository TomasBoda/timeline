import { DEFAULT_SHEET, GENERIC_CELL } from "@/core/constants";
import { Cell, SheetCellId, SpreadsheetDataType } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { Observable, Subject } from "rxjs";

/** Type representing the state emitted by the spreadsheet data */
export type SpreadsheetDataState = {
    /** Sheet-qualified cells and their contents */
    data: SpreadsheetDataType;
    /** Ordered names of the spreadsheet sheets */
    sheets: string[];
};

/** Class that holds the spreadsheet sheets, cells and their contents (formula, styling, ...) */
export class SpreadsheetData {
    // object holding the spreadsheet data (keyed by sheet-qualified cell IDs)
    private static data: SpreadsheetDataType = {};
    // ordered names of the spreadsheet sheets
    private static sheets: string[] = [DEFAULT_SHEET];
    // data subject that emits changes to the spreadsheet data
    private static dataSubject = new Subject<SpreadsheetDataState>();

    /**
     * Returns the data of a single cell
     * @param cellId sheet-qualified cell ID to retrieve data for
     * @returns cell's data
     */
    public static get(cellId: SheetCellId): Cell {
        return this.data[cellId] ?? GENERIC_CELL;
    }

    /**
     * Updates the data of a single cell and emits changes
     * @param cellId sheet-qualified cell ID to update data for
     * @param cell new cell data
     */
    public static update(cellId: SheetCellId, cell: Partial<Cell>): void {
        if (!this.data[cellId]) {
            this.data[cellId] = { ...GENERIC_CELL, ...cell };
        }

        if (cell.formula === "") {
            delete this.data[cellId];
        } else {
            this.data[cellId] = { ...this.data[cellId], ...cell };
        }

        this.emit();
    }

    /**
     * Returns the current spreadsheet data
     * @returns current spreadsheet data
     */
    public static getData() {
        return this.data;
    }

    /**
     * Returns the current spreadsheet sheets
     * @returns ordered names of the spreadsheet sheets
     */
    public static getSheets() {
        return this.sheets;
    }

    /**
     * Sets the spreadsheet data (overrides existing data) and emits changes
     * @param data new spreadsheet data
     * @param sheets new spreadsheet sheets (keeps the current sheets if not provided)
     */
    public static setData(data: SpreadsheetDataType, sheets?: string[]): void {
        this.data = data;
        if (sheets && sheets.length > 0) this.sheets = [...sheets];
        this.emit();
    }

    /**
     * Clears the spreadsheet data, resets sheets to the default sheet and emits changes
     */
    public static reset(): void {
        this.data = {};
        this.sheets = [DEFAULT_SHEET];
        this.emit();
    }

    /**
     * Adds a new (empty) sheet and emits changes
     * @param name name of the new sheet
     */
    public static addSheet(name: string): void {
        this.sheets = [...this.sheets, name];
        this.emit();
    }

    /**
     * Renames a sheet, moves its cells under the new name,
     * rewrites all formulas referencing the sheet and emits changes
     * @param oldName current name of the sheet
     * @param newName new name of the sheet
     */
    public static renameSheet(oldName: string, newName: string): void {
        const data: SpreadsheetDataType = {};

        for (const [key, cell] of Object.entries(this.data)) {
            const { sheet, cellId } = SpreadsheetUtils.parseSheetCellId(key);
            const newKey =
                sheet === oldName
                    ? SpreadsheetUtils.toSheetCellId(newName, cellId)
                    : (key as SheetCellId);

            const formula = cell.formula.trim().startsWith("=")
                ? SpreadsheetUtils.renameSheetInFormula(
                      cell.formula,
                      oldName,
                      newName,
                  )
                : cell.formula;

            data[newKey] = { ...cell, formula };
        }

        this.data = data;
        this.sheets = this.sheets.map((sheet) =>
            sheet === oldName ? newName : sheet,
        );
        this.emit();
    }

    /**
     * Removes a sheet together with all of its cells and emits changes
     * @param name name of the sheet to remove
     */
    public static removeSheet(name: string): void {
        for (const key of Object.keys(this.data)) {
            const { sheet } = SpreadsheetUtils.parseSheetCellId(key);
            if (sheet === name) delete this.data[key as SheetCellId];
        }

        this.sheets = this.sheets.filter((sheet) => sheet !== name);
        this.emit();
    }

    /**
     * Observable that emits changes to the spreadsheet data
     * @returns observable object
     */
    public static observable(): Observable<SpreadsheetDataState> {
        return this.dataSubject.asObservable();
    }

    /**
     * Emits changes to the spreadsheet data
     */
    private static emit(): void {
        this.dataSubject.next({ data: this.data, sheets: this.sheets });
    }
}
