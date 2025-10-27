"use client";

import { CellData } from "../spreadsheet.component";
import { CELL_HEIGHT, CELL_WIDTH } from "../spreadsheet.constants";

export const GridCell = ({ ri, ci, value, isEditing, data }: CellData) => {
    const top = ri * CELL_HEIGHT;
    const left = ci * CELL_WIDTH;

    const isBold = data.bold ?? false;
    const isItalic = data.italic ?? false;
    const isUnderline = data.underline ?? false;
    const fontSize = data.fontSize ?? 12;
    const align = data.align ?? "left";
    const color = data.color ?? "#000000";
    const background = data.background ?? "transparent";

    return (
        <div
            className="text-primary absolute z-10 flex items-center bg-transparent p-0 px-2 font-normal outline-none select-none"
            style={{
                left: `${left + 0.1}px`,
                top: `${top + 0.1}px`,
                width: `${CELL_WIDTH - 0.2}px`,
                height: `${CELL_HEIGHT - 0.2}px`,

                color,
                backgroundColor: background,
            }}
        >
            {isEditing ? (
                <span className="line-clamp-1 truncate">{value}</span>
            ) : (
                <span
                    className="line-clamp-1 w-full truncate"
                    style={{
                        fontWeight: isBold ? "bold" : "normal",
                        fontStyle: isItalic ? "italic" : "normal",
                        textDecoration: isUnderline ? "underline" : "none",
                        fontSize,
                        textAlign: align,
                    }}
                >
                    {value}
                </span>
            )}
        </div>
    );
};
