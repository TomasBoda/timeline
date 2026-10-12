"use client";

import { REFERENCE_COLORS } from "@/core/constants";
import { CELL_HEIGHT, CELL_WIDTH } from "@/core/rendering-engine";
import { CellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useMemo,
} from "react";
import { useSpreadsheet } from "../engine/useSpreadsheet";
import { useFormula } from "./useFormula";
import { useSelection } from "./useSelection";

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
    const { activeSheet, sheets, toSheetCellId } = spreadsheet;

    // sheet-qualified ID of the edited cell
    const selectedCell = useMemo(() => {
        if (!selection.selectedCell) return undefined;
        return toSheetCellId(selection.selectedCell);
    }, [selection.selectedCell, toSheetCellId]);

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
        // if the formula is not a real cell formula, don't generate references
        if (!cellFormula.trim().startsWith("=")) return undefined;

        // references are sheet-qualified (e.g. Sheet 1!A1, Sheet 1!A1:B2)
        const formulaReferences = SpreadsheetUtils.getCellReferences(
            cellFormula,
            activeSheet,
            sheets,
        );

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
                if (colorMap.has(reference)) continue;

                colorMap.set(
                    reference,
                    REFERENCE_COLORS[colorIndex % REFERENCE_COLORS.length],
                );

                colorIndex++;
                continue;
            }
        }

        return colorMap;
    }, [cellFormula, selectedCell, activeSheet, sheets]);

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

        // only references pointing to the active sheet are displayed in the grid
        const referencesArray = Array.from(references.entries())
            .map(([reference, color]) => ({
                ...SpreadsheetUtils.parseSheetCellId(reference),
                qualifiedReference: reference,
                color,
            }))
            .filter(({ sheet }) => sheet === activeSheet)
            .map(({ cellId, qualifiedReference, color }) => ({
                reference: cellId as string,
                qualifiedReference,
                color,
            }));

        return (
            <>
                {referencesArray.map(
                    ({ reference, qualifiedReference, color }, index) => {
                        if (qualifiedReference === selectedCell) return null;

                        if (isCell(reference)) {
                            return getCellReferenceElement(
                                reference,
                                color,
                                index,
                            );
                        }

                        if (isRange(reference)) {
                            return getRangeReferenceElement(
                                reference,
                                color,
                                index,
                            );
                        }

                        return null;
                    },
                )}
            </>
        );
    }, [references, activeSheet, selectedCell]);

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
