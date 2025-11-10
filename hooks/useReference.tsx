"use client";

import {
    CELL_HEIGHT,
    CELL_WIDTH,
    REFERENCE_COLORS,
} from "@/screens/spreadsheet/spreadsheet.constants";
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
import { useSpreadsheet } from "./useSpreadsheet";

type ReferenceContextType = {
    references?: Map<string, string>;
    Reference: () => ReactNode;
};

const ReferenceContext = createContext<ReferenceContextType | undefined>(
    undefined,
);

export const ReferenceProvider = ({ children }: { children: ReactNode }) => {
    const formula = useFormula();
    const selection = useSelection();
    const spreadsheet = useSpreadsheet();

    const isFormulaFocused = formula.isFocused;

    const selectedCell = useMemo(() => {
        if (!selection.selection?.start || !selection.selection?.end)
            return undefined;
        if (selection.selection?.start !== selection.selection?.end)
            return undefined;
        return selection.selection?.start;
    }, [selection.selection?.start, selection.selection?.end]);

    const cellFormula = useMemo(() => {
        if (!selectedCell) return undefined;
        if (!isFormulaFocused) return undefined;
        if (!spreadsheet.data[selectedCell]) return undefined;
        return spreadsheet.data[selectedCell].formula;
    }, [selectedCell, isFormulaFocused, spreadsheet.data]);

    const isCell = (reference: string) => !reference.includes(":");
    const isRange = (reference: string) => reference.includes(":");

    const references = useMemo(() => {
        if (!cellFormula) return undefined;

        const formulaReferences =
            SpreadsheetUtils.getCellReferences(cellFormula);

        if (formulaReferences.length === 0) return undefined;

        let colorIndex = 0;
        const colorMap: Map<string, string> = new Map();

        for (const reference of formulaReferences) {
            if (isCell(reference)) {
                if (reference === selectedCell) {
                    colorMap.set(reference, "rgb(140, 108, 209)");
                    continue;
                }

                if (colorMap.has(reference)) continue;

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

                if (colorMap.has(reference)) continue;

                colorMap.set(
                    cellId,
                    REFERENCE_COLORS[colorIndex % REFERENCE_COLORS.length],
                );

                colorIndex++;
                continue;
            }
        }

        return colorMap;
    }, [cellFormula, selectedCell]);

    const getCellReferenceElement = (
        reference: string,
        color: string,
        index: number,
    ) => {
        const coords = SpreadsheetUtils.cellIdToCoords(reference as CellId);

        return (
            <div
                key={`${reference}-${index}`}
                className="absolute z-20"
                style={{
                    width: CELL_WIDTH - 0.5,
                    height: CELL_HEIGHT - 1,
                    top: coords.ri * CELL_HEIGHT,
                    left: coords.ci * CELL_WIDTH,
                    border: `2px solid ${color}`,
                }}
            />
        );
    };

    const getRangeReferenceElement = (
        reference: string,
        color: string,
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
                    border: `2px solid ${color}`,
                }}
            />
        );
    };

    const Reference = useCallback(() => {
        if (!references) return null;

        const referencesArray = Array.from(references.entries()).map(
            ([reference, color]) => ({ reference, color }),
        );

        return (
            <>
                {referencesArray.map(({ reference, color }, index) => {
                    if (reference === selectedCell) return null;

                    if (isCell(reference)) {
                        return getCellReferenceElement(reference, color, index);
                    }

                    if (isRange(reference)) {
                        return getRangeReferenceElement(
                            reference,
                            color,
                            index,
                        );
                    }

                    return null;
                })}
            </>
        );
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [references]);

    const values = { Reference, references };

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
