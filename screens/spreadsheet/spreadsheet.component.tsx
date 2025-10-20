"use client";

import { useFormula } from "@/hooks/useFormula";
import { useSelection } from "@/hooks/useSelection";
import {
    ComponentProps,
    KeyboardEvent,
    memo,
    ReactNode,
    useCallback,
    useEffect,
    useRef,
} from "react";
import { CELL_HEIGHT, CELL_WIDTH } from "./spreadsheet.constants";
import { CellCoords, CellId } from "./spreadsheet.model";
import { SpreadsheetUtils } from "./spreadsheet.utils";
import { VirtualizedSpreadsheet } from "./spreadsheet.virtualized";

type CellProps = ComponentProps<"div"> & {
    children?: ReactNode;
    isSelected: boolean;
};

const cellSize = { width: CELL_WIDTH, height: CELL_HEIGHT };

const Cell = memo(({ isSelected, children, ...props }: CellProps) => {
    const cellRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isSelected && cellRef.current) {
            cellRef.current.focus();
        }
    }, [isSelected]);

    return (
        <div
            ref={cellRef}
            className="border-b border-r bg-background flex items-center justify-center text-xs focus:outline-none"
            style={{
                ...cellSize,
                backgroundColor: isSelected ? "var(--muted)" : "transparent",
            }}
            tabIndex={isSelected ? 0 : -1}
            {...props}
        >
            {children}
        </div>
    );
});

export const Spreadsheet = () => {
    const selection = useSelection();
    const formula = useFormula();

    const onCellClick = useCallback((cellId: CellId) => {
        // Handle cell click logic here
    }, []);

    const onCellKeyDown = useCallback(
        (event: KeyboardEvent<HTMLDivElement>, cellId: CellId) => {
            formula.ref.current?.focus();
        },
        [formula.ref.current],
    );

    const renderCell = useCallback(
        ({ ri, ci }: CellCoords) => {
            const coords = { ri, ci };
            const cellId = SpreadsheetUtils.cellCoordsToId({
                ri,
                ci,
            });
            const isSelected = selection.isCellSelected(coords);

            return (
                <Cell
                    id={cellId}
                    key={cellId}
                    isSelected={isSelected}
                    onKeyDown={(event) => onCellKeyDown(event, cellId)}
                    onMouseDown={(event) => {
                        onCellClick(cellId);
                        event.preventDefault();
                        selection.listeners.handleMouseDown(coords);
                    }}
                    onMouseEnter={() =>
                        selection.listeners.handleMouseMove(coords)
                    }
                    onMouseUp={() => {
                        selection.listeners.handleMouseUp();
                    }}
                ></Cell>
            );
        },
        [selection, onCellClick, onCellKeyDown],
    );

    return (
        <div className="w-full h-full overflow-hidden relative">
            <VirtualizedSpreadsheet>{renderCell}</VirtualizedSpreadsheet>
        </div>
    );
};
