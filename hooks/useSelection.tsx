"use client";

import { CellCoords, CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from "react";
import {
    CELL_WIDTH,
    CELL_HEIGHT,
    REFERENCE_COLORS,
} from "../screens/spreadsheet/spreadsheet.constants";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { useFormula } from "./useFormula";

type Selection = {
    start: CellId;
    end: CellId;
};

type SelectionContextType = {
    selection?: Selection;
    normalized?: Selection;
    select: (selection: Selection) => void;
    Selection: () => ReactNode;
    isSelecting: boolean;
    setIsSelecting: (isSelecting: boolean) => void;
};

const SelectionContext = createContext<SelectionContextType | undefined>(
    undefined,
);

export const SelectionProvider = ({ children }: { children: ReactNode }) => {
    const formula = useFormula();
    const isFormulaFocused = formula.isFocused;

    const [selection, setSelection] = useState<Selection | undefined>(
        undefined,
    );
    const [isSelecting, setIsSelecting] = useState(false);

    const getNormalizedSelection = (selection: Selection): Selection => {
        const startCellId = selection.start;
        const endCellId = selection.end;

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

    const select = (selection: Selection) => {
        setSelection(selection);
    };

    const Selection = useCallback(() => {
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
            top: startCellCoords.ri * CELL_HEIGHT,
            width: (endCellCoords.ci - startCellCoords.ci + 1) * CELL_WIDTH,
            height: (endCellCoords.ri - startCellCoords.ri + 1) * CELL_HEIGHT,
        };

        const cellIndicator = {
            top:
                SpreadsheetUtils.cellIdToCoords(selection.start).ri *
                CELL_HEIGHT,
            left:
                SpreadsheetUtils.cellIdToCoords(selection.start).ci *
                CELL_WIDTH,
            width: CELL_WIDTH,
            height: CELL_HEIGHT,
        };

        const cellDrag = {
            top: cellSelection.top + cellSelection.height - 5,
            left: cellSelection.left + cellSelection.width - 5,
        };

        const isSingleCellSelected =
            normalizedSelection.start === normalizedSelection.end;
        const singleSelectedCell = isSingleCellSelected
            ? normalizedSelection.start
            : undefined;
        const formula = !!singleSelectedCell
            ? SpreadsheetData.get(singleSelectedCell).formula
            : undefined;
        const references =
            isSingleCellSelected && formula
                ? SpreadsheetUtils.getCellReferences(formula)
                : [];

        const map: Map<string, string> = new Map();
        let index = 0;

        references.forEach((reference) => {
            if (reference.includes(":")) {
                const [startCellId, endCellId] = reference.split(":");
                map.set(
                    `${startCellId}:${endCellId}`,
                    REFERENCE_COLORS[index % REFERENCE_COLORS.length],
                );
                index++;
            } else {
                if (reference === singleSelectedCell) return;

                map.set(
                    reference,
                    REFERENCE_COLORS[index % REFERENCE_COLORS.length],
                );
                index++;
            }
        });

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

                {!isSelecting && (
                    <div
                        className="absolute z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)"
                        style={cellDrag}
                    />
                )}

                {isFormulaFocused &&
                    references.map((reference, index) => {
                        if (reference === singleSelectedCell) return null;

                        if (reference.includes(":")) {
                            const [startRefId, endRefId] = reference.split(
                                ":",
                            ) as [CellId, CellId];

                            const startRefCoords =
                                SpreadsheetUtils.cellIdToCoords(startRefId);
                            const endRefCoords =
                                SpreadsheetUtils.cellIdToCoords(endRefId);

                            return (
                                <div
                                    key={reference + "-" + index}
                                    className="absolute z-20"
                                    style={{
                                        width:
                                            (endRefCoords.ci -
                                                startRefCoords.ci +
                                                1) *
                                            CELL_WIDTH,
                                        height:
                                            (endRefCoords.ri -
                                                startRefCoords.ri +
                                                1) *
                                            CELL_HEIGHT,
                                        top: startRefCoords.ri * CELL_HEIGHT,
                                        left: startRefCoords.ci * CELL_WIDTH,
                                        border: `2px solid ${map.get(`${startRefId}:${endRefId}`)}`,
                                    }}
                                />
                            );
                        }

                        const startRefCoords = SpreadsheetUtils.cellIdToCoords(
                            reference as CellId,
                        );
                        const startRefId =
                            SpreadsheetUtils.cellCoordsToId(startRefCoords);

                        return (
                            <div
                                key={reference + "-" + index}
                                className="absolute z-20"
                                style={{
                                    width: CELL_WIDTH - 0.5,
                                    height: CELL_HEIGHT - 1,
                                    top: startRefCoords.ri * CELL_HEIGHT,
                                    left: startRefCoords.ci * CELL_WIDTH,
                                    border: `2px solid ${map.get(startRefId)}`,
                                }}
                            />
                        );
                    })}
            </>
        );
    }, [selection, isSelecting, isFormulaFocused]);

    const values = {
        selection,
        normalized: selection ? getNormalizedSelection(selection) : undefined,
        select,
        Selection,
        isSelecting,
        setIsSelecting,
    };

    return (
        <SelectionContext.Provider value={values}>
            {children}
        </SelectionContext.Provider>
    );
};

export const useSelection = () => {
    const context = useContext(SelectionContext);

    if (!context) {
        throw new Error("useSelection must be used within a SelectionContext");
    }

    return context;
};
