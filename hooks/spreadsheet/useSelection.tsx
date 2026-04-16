"use client";

import { CellCoords, CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
} from "../../screens/spreadsheet/spreadsheet.constants";

type Selection = {
    start: CellId;
    end: CellId;
};

type SelectFunction = (selection: Selection) => void;

type SelectionContextType = {
    selection?: Selection;
    normalized?: Selection;
    selectedCell?: CellId;
    select: SelectFunction;
    Selection: () => ReactNode;
    isSelecting: boolean;
    setIsSelecting: (isSelecting: boolean) => void;
    drag: boolean;
    setDrag: (drag: boolean) => void;
};

const SelectionContext = createContext<SelectionContextType | undefined>(
    undefined,
);

export const SelectionProvider = ({ children }: { children: ReactNode }) => {
    const [selection, setSelection] = useState<Selection>();
    const [isSelecting, setIsSelecting] = useState(false);
    const [drag, setDrag] = useState(false);

    const getNormalizedSelection = (selection: Selection): Selection => {
        const { start: startCellId, end: endCellId } = selection;

        const startCellCoords = SpreadsheetUtils.cellIdToCoords(startCellId);
        const endCellCoords = SpreadsheetUtils.cellIdToCoords(endCellId);

        const firstCellCoords: CellCoords = {
            ri: Math.min(startCellCoords.ri, endCellCoords.ri),
            ci: Math.min(startCellCoords.ci, endCellCoords.ci),
        };

        const lastCellCoords: CellCoords = {
            ri: Math.max(startCellCoords.ri, endCellCoords.ri),
            ci: Math.max(startCellCoords.ci, endCellCoords.ci),
        };

        const firstCellId = SpreadsheetUtils.cellCoordsToId(firstCellCoords);
        const lastCellId = SpreadsheetUtils.cellCoordsToId(lastCellCoords);

        return { start: firstCellId, end: lastCellId };
    };

    const select: SelectFunction = (selection: Selection) => {
        setSelection(selection);
    };

    const Selection = () => {
        if (!selection) return null;

        const normalizedSelection = getNormalizedSelection({
            start: selection.start,
            end: selection.end,
        });

        const startCellCoords = SpreadsheetUtils.cellIdToCoords(
            normalizedSelection.start,
        );
        const endCellCoords = SpreadsheetUtils.cellIdToCoords(
            normalizedSelection.end,
        );

        const cellSelection = {
            left: startCellCoords.ci * CELL_WIDTH,
            top: startCellCoords.ri * CELL_HEIGHT - 0.7,
            width: (endCellCoords.ci - startCellCoords.ci + 1) * CELL_WIDTH,
            height:
                (endCellCoords.ri - startCellCoords.ri + 1) * CELL_HEIGHT + 0.2,
        };

        const cellIndicator = {
            top:
                SpreadsheetUtils.cellIdToCoords(selection.start).ri *
                    CELL_HEIGHT -
                0.7,
            left:
                SpreadsheetUtils.cellIdToCoords(selection.start).ci *
                CELL_WIDTH,
            width: CELL_WIDTH,
            height: CELL_HEIGHT + 0.2,
        };

        const cellDrag = {
            top: cellSelection.top + cellSelection.height - 5,
            left: cellSelection.left + cellSelection.width - 5,
        };

        return (
            <>
                {normalizedSelection.start !== normalizedSelection.end && (
                    <div
                        className="absolute z-25 bg-(--selection-bg)"
                        style={cellSelection}
                    />
                )}

                {!isSelecting && (
                    <div
                        className="absolute z-30 border border-(--selection-border)"
                        style={cellSelection}
                    />
                )}

                <div
                    className="absolute z-25 border-2 border-(--selection-border)"
                    style={cellIndicator}
                />

                {!isSelecting &&
                    normalizedSelection.start === normalizedSelection.end && (
                        <div
                            className="absolute z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)"
                            style={cellDrag}
                            onMouseDown={() => setDrag(true)}
                        />
                    )}
            </>
        );
    };

    const normalized = selection
        ? getNormalizedSelection(selection)
        : undefined;

    const selectedCell = useMemo(() => {
        if (!selection?.start || !selection?.end) return undefined;
        if (selection.start !== selection.end) return undefined;
        return selection.start;
    }, [selection?.start, selection?.end]);

    const values = {
        selection,
        normalized,
        selectedCell,
        select,
        Selection,
        isSelecting,
        setIsSelecting,
        drag,
        setDrag,
    };

    return (
        <SelectionContext.Provider value={values}>
            {children}
        </SelectionContext.Provider>
    );
};

/** Hook that manages cell selection in the spreadsheet */
export const useSelection = () => {
    const context = useContext(SelectionContext);

    if (!context) {
        throw new Error("useSelection must be used within a SelectionContext");
    }

    return context;
};
