import { CellId } from "@/screens/spreadsheet/spreadsheet.model";

export class TopologyError extends Error {
    public cellId: CellId;

    constructor(message: string, cellId: CellId) {
        super(message);
        this.name = "TopologyError";
        this.cellId = cellId;
    }
}
