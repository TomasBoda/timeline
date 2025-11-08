"use client";

import {
    CELL_HEIGHT,
    CELL_WIDTH,
    REFERENCE_COLORS,
} from "@/screens/spreadsheet/spreadsheet.constants";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useMemo,
} from "react";
import { useFormula } from "./useFormula";
import { useSelection } from "./useSelection";

type ReferenceContextType = {
    Reference: () => ReactNode;
};

const ReferenceContext = createContext<ReferenceContextType | undefined>(
    undefined,
);

export const ReferenceProvider = ({ children }: { children: ReactNode }) => {
    const formula = useFormula();
    const selection = useSelection();

    const isFormulaFocused = formula.isFocused;

    const selectedCell = useMemo(() => {
        if (!selection.selection?.start || !selection.selection?.end)
            return undefined;
        if (selection.selection?.start !== selection.selection?.end)
            return undefined;
        return selection.selection?.start;
    }, [selection.selection?.start, selection.selection?.end]);

    const isCell = (reference: string) => !reference.includes(":");
    const isRange = (reference: string) => reference.includes(":");

    const getColorMap = (references: string[]) => {
        let colorIndex = 0;
        const colorMap: Map<string, string> = new Map();

        for (const reference of references) {
            if (isCell(reference)) {
                if (reference === selectedCell) continue;

                colorMap.set(
                    reference,
                    REFERENCE_COLORS[colorIndex % REFERENCE_COLORS.length],
                );

                colorIndex++;
                continue;
            }

            if (isRange(reference)) {
                const [startCellId, endCellId] = reference.split(":");
                const cellId = `${startCellId}:${endCellId}`;

                colorMap.set(
                    cellId,
                    REFERENCE_COLORS[colorIndex % REFERENCE_COLORS.length],
                );

                colorIndex++;
                continue;
            }
        }

        return colorMap;
    };

    const getCellReferenceElement = (
        reference: string,
        colorMap: Map<string, string>,
        index: number,
    ) => {
        const startRefCoords = SpreadsheetUtils.cellIdToCoords(
            reference as CellId,
        );
        const startRefId = SpreadsheetUtils.cellCoordsToId(startRefCoords);

        return (
            <div
                key={`${reference}-${index}`}
                className="absolute z-20"
                style={{
                    width: CELL_WIDTH - 0.5,
                    height: CELL_HEIGHT - 1,
                    top: startRefCoords.ri * CELL_HEIGHT,
                    left: startRefCoords.ci * CELL_WIDTH,
                    border: `2px solid ${colorMap.get(startRefId)}`,
                }}
            />
        );
    };

    const getRangeReferenceElement = (
        reference: string,
        colorMap: Map<string, string>,
        index: number,
    ) => {
        const [startRefId, endRefId] = reference.split(":") as [CellId, CellId];

        const startRefCoords = SpreadsheetUtils.cellIdToCoords(startRefId);
        const endRefCoords = SpreadsheetUtils.cellIdToCoords(endRefId);

        return (
            <div
                key={`${reference}-${index}`}
                className="absolute z-20"
                style={{
                    width:
                        (endRefCoords.ci - startRefCoords.ci + 1) * CELL_WIDTH,
                    height:
                        (endRefCoords.ri - startRefCoords.ri + 1) * CELL_HEIGHT,
                    top: startRefCoords.ri * CELL_HEIGHT,
                    left: startRefCoords.ci * CELL_WIDTH,
                    border: `2px solid ${colorMap.get(`${startRefId}:${endRefId}`)}`,
                }}
            />
        );
    };

    const Reference = useCallback(() => {
        if (!isFormulaFocused) return null;
        if (!selectedCell) return null;

        const formula = SpreadsheetData.get(selectedCell).formula;
        if (!formula) return null;

        const references = SpreadsheetUtils.getCellReferences(formula);
        const colorMap = getColorMap(references);

        return (
            <>
                {references.map((reference, index) => {
                    if (reference === selectedCell) return null;

                    if (isCell(reference)) {
                        return getCellReferenceElement(
                            reference,
                            colorMap,
                            index,
                        );
                    }

                    if (isRange(reference)) {
                        return getRangeReferenceElement(
                            reference,
                            colorMap,
                            index,
                        );
                    }

                    return null;
                })}
            </>
        );
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isFormulaFocused, selectedCell]);

    const values = { Reference };

    return (
        <ReferenceContext.Provider value={values}>
            {children}
        </ReferenceContext.Provider>
    );
};

export const useReference = () => {
    const context = useContext(ReferenceContext);

    if (!context) {
        throw new Error("useReference must be used within a ReferenceContext");
    }

    return context;
};
