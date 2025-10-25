"use client";

import { CELL_HEIGHT, CELL_WIDTH } from "../spreadsheet.constants";

export interface CellData {
    [key: string]: string;
}

interface GridCellProps {
    ri: number;
    ci: number;
    text: string;
}

export const GridCell = ({ ri, ci, text }: GridCellProps) => {
    const top = ri * CELL_HEIGHT;
    const left = ci * CELL_WIDTH;

    return (
        <div
            className="text-primary absolute z-1 flex items-center bg-transparent outline-none select-none"
            style={{
                left: `${left}px`,
                top: `${top}px`,
                width: `${CELL_WIDTH}px`,
                height: `${CELL_HEIGHT}px`,
                fontSize: "12px",
            }}
        >
            <div className="relative h-full w-full px-2 py-1">
                <span className="w-full truncate">{text}</span>

                <div className="absolute right-0 bottom-0 h-3 w-3 hover:cursor-cell" />
            </div>
        </div>
    );
};
