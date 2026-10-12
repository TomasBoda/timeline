"use client";

import { Model } from "@/api/model";
import { SpreadsheetData } from "@/core/data";
import { COLS, ROWS, SpreadsheetWrapper } from "@/core/rendering-engine";
import { Engine } from "@/core/spreadsheet-engine/engine";
import { ErrorValue, ValueType } from "@/core/spreadsheet-engine/runtime";
import { CellId, SheetCellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { useCellData } from "@/hooks/engine/useCellData";
import { useEngine } from "@/hooks/engine/useEngine";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { useStepper } from "@/hooks/engine/useStepper";
import { useContainerRef } from "@/hooks/general/useContainerRef";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { useClipboard } from "@/hooks/spreadsheet/useClipboard";
import { useFormula } from "@/hooks/spreadsheet/useFormula";
import { useKeystrokes } from "@/hooks/spreadsheet/useKeystrokes";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import { useCallback, useEffect } from "react";
import { SheetTabs } from "./sheet-tabs.component";
import { SpreadsheetCell } from "./spreadsheet.cell";
import {
    useInitializeDatasets,
    useInitializeOnboardingAndTour,
    useInitializeProject,
} from "./spreadsheet.hooks";

interface SpreadsheetProps {
    user?: Model.User;
    project?: Model.Project;
    datasets?: Model.Dataset[];
}

export const Spreadsheet = ({ user, project, datasets }: SpreadsheetProps) => {
    const spreadsheet = useSpreadsheet();
    const formula = useFormula();
    const selection = useSelection();
    const clipboard = useClipboard();
    const stepper = useStepper();
    const message = useMessage();
    const engine = useEngine();

    const data = useCellData();

    useKeystrokes({ user, project });
    useInitializeOnboardingAndTour({ user });
    useInitializeDatasets({ datasets });
    useInitializeProject({ project });

    const { containerRef } = useContainerRef();
    const { activeSheet, toSheetCellId } = spreadsheet;

    const selectedCellId = selection.selection?.start;

    // set formula input value when selected cell or active sheet changes
    useEffect(() => {
        if (!selectedCellId) return;
        const cellId = toSheetCellId(selectedCellId);
        const formulaValue = SpreadsheetData.get(cellId).formula;
        formula.setValue(formulaValue);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedCellId, activeSheet]);

    // triggers when the user clicks on a cell while holding the shift key
    const onReferenceClick = useCallback(
        (cellId: CellId) => {
            if (!formula.ref.current) return;

            const { selectionStart, selectionEnd } = formula.ref.current;
            if (!selectionStart || !selectionEnd) return;

            const leftPart = formula.value.substring(0, selectionStart);
            const rightPart = formula.value.substring(selectionEnd);

            const cellText =
                selectedCellId && selectedCellId === cellId
                    ? `${cellId}[-1]`
                    : cellId;

            const value = leftPart + cellText + rightPart;

            formula.setValue(value);

            if (selectedCellId) {
                SpreadsheetData.update(toSheetCellId(selectedCellId), {
                    formula: value,
                });
            }

            requestAnimationFrame(() => {
                formula.focus();

                // set correct selection range (right after the inserted cell ID)
                formula.ref.current?.setSelectionRange(
                    leftPart.length + cellText.length,
                    leftPart.length + cellText.length,
                );
            });
        },
        [formula, selectedCellId, toSheetCellId],
    );

    // triggers when the user clicks on a cell
    const onClick = useCallback(
        (cellId: CellId) => {
            // build and evaluate previously selected cell
            if (selectedCellId && formula.isFocused) {
                engine.build([toSheetCellId(selectedCellId)]);
            }

            // needs to be here to focus the container again on cell click
            requestAnimationFrame(() => {
                containerRef.current?.focus();
            });

            // show error message if the clicked cell has errors
            const value = engine.get(toSheetCellId(cellId), stepper.step);
            if (value?.type === ValueType.Error) {
                const errorValue = value as ErrorValue;
                message.show(MessageType.Error, errorValue.value);
                return;
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            selectedCellId,
            spreadsheet.data,
            formula,
            containerRef,
            engine.get,
            stepper.step,
            message,
            toSheetCellId,
        ],
    );

    const onCellCopy = useCallback(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) return;

        const start = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.start,
        );
        const end = SpreadsheetUtils.cellIdToCoords(selection.normalized.end);

        const cells: SheetCellId[] = [];

        for (let ri = start.ri; ri <= end.ri; ri++) {
            for (let ci = start.ci; ci <= end.ci; ci++) {
                cells.push(
                    toSheetCellId(SpreadsheetUtils.cellCoordsToId({ ri, ci })),
                );
            }
        }

        clipboard.copy(cells);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.normalized, toSheetCellId]);

    const onCellPaste = useCallback(() => {
        if (!selection.normalized?.start) return;
        const cellId = toSheetCellId(selection.normalized.start);
        const pastedCells = clipboard.paste(cellId);
        formula.setValue(SpreadsheetData.get(cellId).formula ?? "");

        engine.build(pastedCells);

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.normalized?.start, toSheetCellId]);

    const onBackspace = useCallback(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) return;

        const [start, end] = [
            SpreadsheetUtils.cellIdToCoords(selection.normalized.start),
            SpreadsheetUtils.cellIdToCoords(selection.normalized.end),
        ];

        for (const key of Object.keys(spreadsheet.data)) {
            const cellId = key as SheetCellId;
            const { sheet } = SpreadsheetUtils.parseSheetCellId(cellId);
            if (sheet !== activeSheet) continue;

            const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

            if (
                ri >= start.ri &&
                ri <= end.ri &&
                ci >= start.ci &&
                ci <= end.ci
            ) {
                SpreadsheetData.update(cellId, { formula: "" });
                Engine.remove(cellId);
            }
        }

        formula.setValue("");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.selection, spreadsheet.data, activeSheet]);

    const onSelectAll = useCallback(() => {
        const [start, end] = [
            SpreadsheetUtils.cellCoordsToId({ ri: 0, ci: 0 }),
            SpreadsheetUtils.cellCoordsToId({ ri: ROWS - 1, ci: COLS - 1 }),
        ];

        selection.select({ start, end });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const onArrowKey = useCallback(
        (event: React.KeyboardEvent) => {
            if (!selectedCellId) return;

            let { ri: newRi, ci: newCi } =
                SpreadsheetUtils.cellIdToCoords(selectedCellId);

            switch (event.key) {
                case "ArrowUp": {
                    newRi = Math.max(0, newRi - 1);
                    break;
                }
                case "ArrowDown": {
                    newRi = Math.min(ROWS - 1, newRi + 1);
                    break;
                }
                case "ArrowLeft": {
                    newCi = Math.max(0, newCi - 1);
                    break;
                }
                case "ArrowRight": {
                    newCi = Math.min(COLS - 1, newCi + 1);
                    break;
                }
            }

            const newCellId = SpreadsheetUtils.cellCoordsToId({
                ri: newRi,
                ci: newCi,
            });

            selection.select({ start: newCellId, end: newCellId });
            formula.setValue(
                SpreadsheetData.get(toSheetCellId(newCellId)).formula,
            );
        },
        [selectedCellId, selection, formula, toSheetCellId],
    );

    const onShiftArrowKey = useCallback(
        (event: React.KeyboardEvent) => {
            if (!selectedCellId) return;

            const endCell = selection.selection?.end;
            if (!endCell) return;

            let { ri: newRi, ci: newCi } =
                SpreadsheetUtils.cellIdToCoords(endCell);

            switch (event.key) {
                case "ArrowUp": {
                    newRi = Math.max(0, newRi - 1);
                    break;
                }
                case "ArrowDown": {
                    newRi = Math.min(ROWS - 1, newRi + 1);
                    break;
                }
                case "ArrowLeft": {
                    newCi = Math.max(0, newCi - 1);
                    break;
                }
                case "ArrowRight": {
                    newCi = Math.min(COLS - 1, newCi + 1);
                    break;
                }
            }

            const newCellId = SpreadsheetUtils.cellCoordsToId({
                ri: newRi,
                ci: newCi,
            });

            selection.select({
                start: selectedCellId,
                end: newCellId,
            });
            formula.setValue(
                SpreadsheetData.get(toSheetCellId(newCellId)).formula,
            );
        },
        [selectedCellId, selection, formula, toSheetCellId],
    );

    const onAnyKey = useCallback(() => {
        if (!selectedCellId) return;

        const cellFormula =
            SpreadsheetData.get(toSheetCellId(selectedCellId))?.formula ?? "";

        formula.focus();
        formula.setValue(cellFormula);

        formula.ref.current?.setSelectionRange(
            cellFormula.length,
            cellFormula.length,
        );
    }, [selectedCellId, formula, toSheetCellId]);

    const onKeyDown = useCallback(
        (event: React.KeyboardEvent) => {
            if (stepper.isPlaying) return;
            if (formula.isFocused) return;

            const ARROW_KEYS = [
                "ArrowUp",
                "ArrowDown",
                "ArrowLeft",
                "ArrowRight",
            ];

            if (event.metaKey) {
                if (event.key === "a") {
                    event.preventDefault();
                    return onSelectAll();
                }

                if (event.key === "c") {
                    event.preventDefault();
                    return onCellCopy();
                }

                if (event.key === "v") {
                    event.preventDefault();
                    return onCellPaste();
                }

                return;
            }

            if (event.key === "Backspace") {
                event.preventDefault();
                return onBackspace();
            }

            if (event.shiftKey) {
                if (ARROW_KEYS.includes(event.key)) {
                    event.preventDefault();
                    return onShiftArrowKey(event);
                }

                // if any other key that SHIFT is pressed, behave as if normal formula input
                if (event.key !== "Shift") {
                    return onAnyKey();
                }

                return;
            }

            if (ARROW_KEYS.includes(event.key)) {
                event.preventDefault();
                return onArrowKey(event);
            }

            return onAnyKey();
        },
        [
            formula.isFocused,
            onSelectAll,
            onCellCopy,
            onCellPaste,
            onBackspace,
            onAnyKey,
            onArrowKey,
            onShiftArrowKey,
            stepper.isPlaying,
        ],
    );

    const onDragRelease = useCallback(() => {
        if (
            !selection.normalized?.start ||
            !selection.normalized?.end ||
            !selection.selection?.start
        )
            return;

        const copyCell = toSheetCellId(selection.selection.start);
        const copyCellCoords = SpreadsheetUtils.cellIdToCoords(copyCell);

        const startCellCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized?.start,
        );
        const endCellCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized?.end,
        );

        const cells: SheetCellId[] = [];

        for (let ri = startCellCoords.ri; ri <= endCellCoords.ri; ri++) {
            for (let ci = startCellCoords.ci; ci <= endCellCoords.ci; ci++) {
                if (ri === copyCellCoords.ri && ci === copyCellCoords.ci) {
                    continue;
                }

                const rowOffset = ri - copyCellCoords.ri;
                const colOffset = ci - copyCellCoords.ci;

                const newCellId = toSheetCellId(
                    SpreadsheetUtils.cellCoordsToId({ ri, ci }),
                );

                const copiedCellFormula =
                    SpreadsheetData.get(copyCell)?.formula ?? undefined;
                if (!copiedCellFormula) continue;

                const newFormula = SpreadsheetUtils.shiftFormula(
                    copiedCellFormula,
                    colOffset,
                    rowOffset,
                );

                SpreadsheetData.update(newCellId, { formula: newFormula });
                cells.push(newCellId);
            }
        }

        engine.build(cells);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection, toSheetCellId]);

    return (
        <div className="flex h-full w-full flex-col overflow-hidden">
            <div className="min-h-0 w-full flex-1">
                <SpreadsheetWrapper
                    data={data}
                    onKeyDown={onKeyDown}
                    onClick={onClick}
                    onReferenceClick={onReferenceClick}
                    onDragRelease={onDragRelease}
                    renderCell={(cell) => (
                        <SpreadsheetCell key={cell.cellId} {...cell} />
                    )}
                />
            </div>

            <SheetTabs />
        </div>
    );
};
