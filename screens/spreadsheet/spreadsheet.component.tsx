"use client";

import { useFormula } from "@/hooks/useFormula";
import { useSelection } from "@/hooks/useSelection";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { useStepper } from "@/hooks/useStepper";
import { useTimelapse } from "@/hooks/useTimelapse";
import { useEffect, useMemo, useRef } from "react";
import { SpreadsheetData } from "./spreadsheet.data";
import { CellId } from "./spreadsheet.model";
import { SpreadsheetUtils } from "./spreadsheet.utils";
import { VirtualizedGrid } from "./virtualized/grid.virtualized";

const useCellData = () => {
    const spreadsheet = useSpreadsheet();
    const formula = useFormula();
    const selection = useSelection();
    const timelapse = useTimelapse();
    const stepper = useStepper();

    const selectedCell = useMemo(() => {
        return selection.startCell ?? undefined;
    }, [selection.startCell, selection.endCell]);

    const cellData = useMemo(() => {
        return Object.entries(spreadsheet.data).map(([key, data]) => {
            const cellId = key as CellId;
            const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

            const formulaValue = data?.formula ?? undefined;
            const timelapseValue =
                timelapse.timelapse
                    .get(cellId)
                    ?.[stepper.step]?.value?.toString() ?? undefined;

            const shouldDisplayFormula =
                formula.isFocused &&
                ri == selectedCell?.ri &&
                ci == selectedCell?.ci;

            const value = shouldDisplayFormula
                ? formulaValue
                : (timelapseValue ?? formulaValue ?? "");

            return { ri, ci, value };
        });
    }, [
        spreadsheet.data,
        timelapse.timelapse,
        stepper.step,
        formula.isFocused,
        selectedCell,
    ]);

    return cellData;
};

export const Spreadsheet = () => {
    const spreadsheet = useSpreadsheet();
    const formula = useFormula();
    const selection = useSelection();
    const timelapse = useTimelapse();
    const stepper = useStepper();

    const cellData = useCellData();

    const containerRef = useRef<HTMLDivElement>(null);

    const selectedCell = useMemo(() => {
        return selection.startCell ?? undefined;
    }, [selection.startCell, selection.endCell]);

    useEffect(() => {
        if (!selectedCell) return;
        const cellId = SpreadsheetUtils.cellCoordsToId(selectedCell);
        const data = spreadsheet.data[cellId];
        formula.setValue(data?.formula ?? "");
    }, [selectedCell]);

    useEffect(() => {
        if (!selectedCell) return;

        const cellId = SpreadsheetUtils.cellCoordsToId(selectedCell);
        SpreadsheetData.update(cellId, { formula: formula.value });
    }, [selectedCell, formula.value]);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (formula.isFocused) return;

            if (event.key === "Backspace") {
                if (!selection.selection.start || !selection.selection.end)
                    return;

                for (
                    let ri = selection.selection.start.ri;
                    ri <= selection.selection.end.ri;
                    ri++
                ) {
                    for (
                        let ci = selection.selection.start.ci;
                        ci <= selection.selection.end.ci;
                        ci++
                    ) {
                        const cellId = SpreadsheetUtils.cellCoordsToId({
                            ri,
                            ci,
                        });

                        SpreadsheetData.update(cellId, { formula: "" });
                    }
                }

                formula.setValue("");
                return;
            }

            formula.focus();
            const cellFormula =
                SpreadsheetData.get(
                    SpreadsheetUtils.cellCoordsToId(selectedCell),
                )?.formula ?? "";
            formula.ref.current?.setSelectionRange(
                cellFormula.length,
                cellFormula.length,
            );
        };

        document.addEventListener("keydown", onKeyDown);

        return () => document.removeEventListener("keydown", onKeyDown);
    }, [selectedCell, formula, selection.selection]);

    return <VirtualizedGrid containerRef={containerRef} data={cellData} />;
};
