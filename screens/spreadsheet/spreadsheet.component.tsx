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
import { SPREADSHEET_COLS, SPREADSHEET_ROWS } from "./spreadsheet.constants";
import { ValueType } from "@/engine/runtime/runtime.model";
import { useClipboard } from "@/hooks/useClipboard";
import { Processor } from "@/engine/processor";

const useCellData = () => {
    const spreadsheet = useSpreadsheet();
    const formula = useFormula();
    const selection = useSelection();
    const timelapse = useTimelapse();
    const stepper = useStepper();

    const selectedCell = useMemo(() => {
        return selection.startCell ?? undefined;
    }, [selection.startCell]);

    const cellData = useMemo(() => {
        return Object.entries(spreadsheet.data).map(([key, data]) => {
            const cellId = key as CellId;
            const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

            const formulaValue = data?.formula ?? undefined;
            const timelapseValue =
                timelapse.timelapse
                    .get(cellId)
                    ?.[stepper.step]?.value?.toString() ?? undefined;

            const isError =
                timelapse.timelapse.get(cellId)?.[stepper.step]?.type ===
                ValueType.Error;

            const shouldDisplayFormula =
                formula.isFocused &&
                ri == selectedCell?.ri &&
                ci == selectedCell?.ci;

            const value = shouldDisplayFormula
                ? formulaValue
                : (timelapseValue ?? formulaValue ?? "");

            return { ri, ci, value, isError };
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
    const cellData = useCellData();
    const clipboard = useClipboard();
    const stepper = useStepper();
    const timelapse = useTimelapse();

    const containerRef = useRef<HTMLDivElement>(null);

    const selectedCell = useMemo(() => {
        return selection.startCell ?? undefined;
    }, [selection.startCell]);

    useEffect(() => {
        if (!selectedCell) return;
        const cellId = SpreadsheetUtils.cellCoordsToId(selectedCell);
        const data = spreadsheet.data[cellId];
        formula.setValue(data?.formula ?? "");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedCell]);

    useEffect(() => {
        if (!selectedCell) return;

        const cellId = SpreadsheetUtils.cellCoordsToId(selectedCell);
        SpreadsheetData.update(cellId, { formula: formula.value });
    }, [selectedCell, formula.value]);

    useEffect(() => {
        if (formula.isFocused) return;

        const cells = Object.keys(spreadsheet.data) as CellId[];
        const newTimelapse = Processor.process(
            cells,
            new Map(),
            0,
            stepper.steps,
        );
        timelapse.setTimelapse(newTimelapse);
    }, [
        spreadsheet.data,
        formula.isFocused,
        stepper.steps,
        timelapse.setTimelapse,
    ]);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (formula.isFocused) return;

            if (event.metaKey) {
                if (event.key === "a") {
                    event.preventDefault();

                    selection.setSelection(
                        { ri: 0, ci: 0 },
                        { ri: SPREADSHEET_ROWS - 1, ci: SPREADSHEET_COLS - 1 },
                    );
                    return;
                }

                if (event.key === "c") {
                    event.preventDefault();

                    const cells: CellId[] = [];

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
                            cells.push(
                                SpreadsheetUtils.cellCoordsToId({ ri, ci }),
                            );
                        }
                    }

                    clipboard.copy(cells);
                    return;
                }

                if (event.key === "v") {
                    event.preventDefault();

                    const cell = SpreadsheetUtils.cellCoordsToId(
                        selection.startCell,
                    );
                    clipboard.paste(cell);
                    formula.setValue(SpreadsheetData.get(cell).formula ?? "");
                }

                return;
            }

            if (event.key === "Backspace") {
                if (!selection.selection.start || !selection.selection.end)
                    return;

                for (const key of Object.keys(spreadsheet.data)) {
                    const cellId = key as CellId;
                    const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

                    if (
                        ri >= selection.selection.start.ri &&
                        ri <= selection.selection.end.ri &&
                        ci >= selection.selection.start.ci &&
                        ci <= selection.selection.end.ci
                    ) {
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
    }, [selectedCell, formula, selection, spreadsheet.data]);

    return <VirtualizedGrid containerRef={containerRef} data={cellData} />;
};
