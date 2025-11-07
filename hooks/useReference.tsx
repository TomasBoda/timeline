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

    const Reference = useCallback(() => {
        if (!isFormulaFocused) return null;
        if (!selectedCell) return null;

        const formula = SpreadsheetData.get(selectedCell).formula;
        if (!formula) return null;

        const references = SpreadsheetUtils.getCellReferences(formula);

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
                if (reference === selectedCell) return;

                map.set(
                    reference,
                    REFERENCE_COLORS[index % REFERENCE_COLORS.length],
                );
                index++;
            }
        });

        return (
            <>
                {references.map((reference, index) => {
                    if (reference === selectedCell) return null;

                    if (reference.includes(":")) {
                        const [startRefId, endRefId] = reference.split(":") as [
                            CellId,
                            CellId,
                        ];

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
