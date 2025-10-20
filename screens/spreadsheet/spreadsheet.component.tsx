"use client";

import { useSelection } from "@/hooks/useSelection";
import { ComponentProps, MouseEvent, ReactNode, useEffect } from "react";
import { CELL_HEIGHT, CELL_WIDTH } from "./spreadsheet.constants";
import { CellCoords } from "./spreadsheet.model";
import { SpreadsheetUtils } from "./spreadsheet.utils";
import { VirtualizedSpreadsheet } from "./spreadsheet.virtualized";

type CellProps = ComponentProps<"div"> & {
    children?: ReactNode;
    isSelected: boolean;
};

const cellSize = { width: CELL_WIDTH, height: CELL_HEIGHT };

const Cell = ({ isSelected, children, ...props }: CellProps) => {
    return (
        <div
            className="border-b border-r bg-background flex items-center justify-center text-xs"
            style={{
                ...cellSize,
                backgroundColor: isSelected ? "var(--muted)" : "transparent",
            }}
            {...props}
        >
            {children}
        </div>
    );
};

export const Spreadsheet = () => {
    const selection = useSelection();

    useEffect(() => {
        console.log("log:", selection.selectedCells);
    }, [selection.selectedCells]);

    const onCellClick = (
        coords: CellCoords,
        event?: MouseEvent<HTMLDivElement>,
    ) => {
        event?.preventDefault();

        if (event) {
            selection.listeners.handleMouseDown(coords);
        }
    };

    return (
        <div className="w-full h-full bg-muted overflow-hidden relative">
            <VirtualizedSpreadsheet>
                {({ ri, ci }) => {
                    const coords = { ri, ci };
                    const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
                    const isSelected = selection.isCellSelected(coords);

                    return (
                        <Cell
                            id={cellId}
                            key={cellId}
                            tabIndex={-1}
                            isSelected={isSelected}
                            onMouseDown={(event) => onCellClick(coords, event)}
                            onMouseEnter={() =>
                                selection.listeners.handleMouseMove(coords)
                            }
                            onMouseUp={() => {
                                selection.listeners.handleMouseUp();
                            }}
                        ></Cell>
                    );
                }}
            </VirtualizedSpreadsheet>
        </div>
    );
};
