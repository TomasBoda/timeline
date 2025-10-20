import { Cell, CellId } from "./spreadsheet.model";

export class Spreadsheet {
    private data: Record<CellId, Cell> = {};

    public get(cellId: CellId): Cell | undefined {
        return this.data[cellId];
    }

    public set(cellId: CellId, cell: Cell): void {
        this.data[cellId] = cell;
    }

    public delete(cellId: CellId): void {
        delete this.data[cellId];
    }

    public clear(): void {
        this.data = {};
    }
}
