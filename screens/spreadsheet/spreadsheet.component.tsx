"use client";

import { Model } from "@/api/model";
import { Processor } from "@/engine/processor";
import { ErrorValue, Value, ValueType } from "@/engine/runtime/runtime.model";
import { useClipboard } from "@/hooks/useClipboard";
import { useCommand } from "@/hooks/useCommand";
import { useContainerRef } from "@/hooks/useContainerRef";
import { useDialog } from "@/hooks/useDialog";
import { useEngine } from "@/hooks/useEngine";
import { useFormula } from "@/hooks/useFormula";
import { useRightSidebar } from "@/hooks/useRightSidebar";
import { useSimulation } from "@/hooks/useSimulation";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { useStepper } from "@/hooks/useStepper";
import { useTimelapse } from "@/hooks/useTimelapse";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useSelection } from "../../hooks/useSelection";
import { SpreadsheetWrapper } from "./engine/spreadsheet.wrapper";
import { COLS, ROWS } from "./spreadsheet.constants";
import { SpreadsheetData } from "./spreadsheet.data";
import { Cell, CellId, SpreadsheetProjectType } from "./spreadsheet.model";
import { SpreadsheetUtils } from "./spreadsheet.utils";

export interface CellData {
    ri: number;
    ci: number;
    value: string;
    isError: boolean;
    isEditing: boolean;
    data: Cell;
}

const useCellData = (): CellData[] => {
    const spreadsheet = useSpreadsheet();
    const formula = useFormula();
    const selection = useSelection();
    const timelapse = useTimelapse();
    const stepper = useStepper();

    const selectedCell = useMemo(() => {
        if (!selection.selection?.start) return undefined;
        return SpreadsheetUtils.cellIdToCoords(selection.selection.start);
    }, [selection]);

    const cellData: CellData[] = useMemo(() => {
        return Object.entries(spreadsheet.data).map(([key, data]) => {
            const cellId = key as CellId;
            const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

            const formulaValue = data?.formula ?? undefined;

            const state = Processor.getStateMap().get(cellId);
            const values = timelapse.timelapse.get(cellId);
            let timelapseValue: Value;

            switch (state) {
                case Processor.CellState.Constant:
                    timelapseValue = values?.get(1) ?? values?.get(0);
                    break;
                case Processor.CellState.Stateless:
                case Processor.CellState.Stateful:
                    timelapseValue = values?.get(stepper.step);
                    break;
            }

            const formattedValue = !formulaValue.trim().startsWith("=")
                ? formulaValue
                : SpreadsheetUtils.getFormattedCellValue(
                      timelapseValue ?? {
                          type: ValueType.Error,
                          value: "#ERROR",
                      },
                  );

            const isError = timelapseValue?.type === ValueType.Error;

            const isEditing =
                formula.isFocused &&
                ri == selectedCell?.ri &&
                ci == selectedCell?.ci;

            const value = isEditing
                ? formulaValue
                : (formattedValue ?? formulaValue ?? "");

            return { ri, ci, value, isError, isEditing, data };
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

interface UseSpreadsheetKeyboardProps {
    user?: Model.User;
    project?: Model.Project;
    projects?: Model.Project[];
}

const useSpreadsheetKeyboard = ({
    user,
    project,
    projects,
}: UseSpreadsheetKeyboardProps) => {
    const dialog = useDialog();
    const command = useCommand();
    const rightSidebar = useRightSidebar();
    const stepper = useStepper();

    const onKeyDown = useCallback(
        (event: KeyboardEvent) => {
            if (stepper.isPlaying) return;

            if (event.metaKey) {
                if (event.key === "s" && user) {
                    event.preventDefault();
                    dialog.open("save-dialog", { user, project });
                    return;
                }

                if (event.key === "e") {
                    event.preventDefault();
                    dialog.open("export-dialog");
                    return;
                }

                if (event.key === "i") {
                    event.preventDefault();
                    dialog.open("import-dialog");
                    return;
                }

                if (event.key === "k" && projects) {
                    event.preventDefault();
                    command.open(projects);
                }

                if (event.key === "g") {
                    event.preventDefault();
                    rightSidebar.toggle("graph");
                }

                if (event.key === "l" && user?.role === "admin") {
                    event.preventDefault();
                    rightSidebar.toggle("chat");
                }
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [stepper.isPlaying, rightSidebar, user, project, projects],
    );

    useEffect(() => {
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [onKeyDown]);
};

interface SpreadsheetProps {
    user?: Model.User;
    project?: Model.Project;
    projects?: Model.Project[];
}

export const Spreadsheet = ({ user, project, projects }: SpreadsheetProps) => {
    const spreadsheet = useSpreadsheet();
    const formula = useFormula();
    const selection = useSelection();
    const clipboard = useClipboard();
    const stepper = useStepper();
    const engine = useEngine();
    const cellData = useCellData();
    const timelapse = useTimelapse();
    const simulation = useSimulation();
    const dialog = useDialog();

    const { containerRef } = useContainerRef();

    useSpreadsheetKeyboard({ user, project, projects });

    const [isChangingCell, setIsChangingCell] = useState<boolean>(false);
    const [isEvaluating, setIsEvaluating] = useState<boolean>(true);

    useEffect(() => {
        if (user) return;
        // TODO: uncomment in production
        //dialog.open("sign-in-dialog");
    }, [user, dialog]);

    useEffect(() => {
        if (!project || !spreadsheet.initialized) return;
        SpreadsheetData.init(project.data.data);
    }, [project, spreadsheet.initialized]);

    const selectedCell = useMemo(() => {
        if (!selection.selection?.start) return undefined;
        return SpreadsheetUtils.cellIdToCoords(selection.selection.start);
    }, [selection.selection?.start]);

    const onReferenceClick = useCallback(
        (cellId: CellId) => {
            if (!formula.ref.current) return;

            const { selectionStart, selectionEnd } = formula.ref.current;

            const leftPart = formula.value.substring(0, selectionStart);
            const rightPart = formula.value.substring(selectionEnd);

            const cellText =
                selectedCell &&
                SpreadsheetUtils.cellCoordsToId(selectedCell) === cellId
                    ? `${cellId}[-1]`
                    : cellId;

            const value = leftPart + cellText + rightPart;

            formula.setValue(value);

            requestAnimationFrame(() => {
                formula.focus();

                // set correct selection range (right after the inserted cell ID)
                formula.ref.current.setSelectionRange(
                    leftPart.length + cellText.length,
                    leftPart.length + cellText.length,
                );
            });
        },
        [formula, selectedCell],
    );

    const onClick = useCallback(
        (cellId: CellId) => {
            const data = spreadsheet.data[cellId];
            setIsChangingCell(true);
            formula.setValue(data?.formula ?? "");

            // needs to be here to focus the container again on cell click
            requestAnimationFrame(() => {
                containerRef.current?.focus();
            });

            const value = timelapse.timelapse.get(cellId)?.get(stepper.step);
            if (!value) return;
            if (value.type !== ValueType.Error) return;

            const errorValue = value as ErrorValue;

            toast.warning(errorValue.value, {
                className: "text-red-200",
                style: {
                    color: "rgb(141, 94, 35)",
                    backgroundColor: "rgb(249, 229, 199)",
                    borderColor: "rgba(141, 94, 35, 0.2)",
                },
            });
        },
        [
            spreadsheet.data,
            formula,
            containerRef,
            timelapse.timelapse,
            stepper.step,
        ],
    );

    const onCellCopy = useCallback(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) return;

        const start = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.start,
        );
        const end = SpreadsheetUtils.cellIdToCoords(selection.normalized.end);

        const cells: CellId[] = [];

        for (let ri = start.ri; ri <= end.ri; ri++) {
            for (let ci = start.ci; ci <= end.ci; ci++) {
                cells.push(SpreadsheetUtils.cellCoordsToId({ ri, ci }));
            }
        }

        clipboard.copy(cells);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.normalized]);

    const onCellPaste = useCallback(() => {
        if (!selection.normalized?.start) return;
        const cellId = selection.normalized.start;
        clipboard.paste(cellId);
        formula.setValue(SpreadsheetData.get(cellId).formula ?? "");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.normalized?.start]);

    const onBackspace = useCallback(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) return;

        const start = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.start,
        );
        const end = SpreadsheetUtils.cellIdToCoords(selection.normalized.end);

        for (const key of Object.keys(spreadsheet.data)) {
            const cellId = key as CellId;
            const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

            if (
                ri >= start.ri &&
                ri <= end.ri &&
                ci >= start.ci &&
                ci <= end.ci
            ) {
                SpreadsheetData.update(cellId, { formula: "" });
            }
        }

        formula.setValue("");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.selection, spreadsheet.data]);

    const onSelectAll = useCallback(() => {
        setIsChangingCell(true);

        const start = SpreadsheetUtils.cellCoordsToId({ ri: 0, ci: 0 });
        const end = SpreadsheetUtils.cellCoordsToId({
            ri: ROWS - 1,
            ci: COLS - 1,
        });

        selection.select({ start, end });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const onArrowKey = useCallback(
        (event: React.KeyboardEvent) => {
            if (!selectedCell) return;

            const { ri, ci } = selectedCell;

            let newRi = ri;
            let newCi = ci;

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

            // needs to be here to not remove the current cell's formula in useEffect below
            setIsChangingCell(true);

            selection.select({ start: newCellId, end: newCellId });
            formula.setValue(SpreadsheetData.get(newCellId).formula);
        },
        [selectedCell, selection, formula],
    );

    const onShiftArrowKey = useCallback(
        (event: React.KeyboardEvent) => {
            if (!selectedCell) return;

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

            // needs to be here to not remove the current cell's formula in useEffect below
            setIsChangingCell(true);

            selection.select({
                start: SpreadsheetUtils.cellCoordsToId(selectedCell),
                end: newCellId,
            });
            formula.setValue(SpreadsheetData.get(newCellId).formula);
        },
        [selectedCell, selection, formula],
    );

    const onAnyKey = useCallback(() => {
        const cellFormula =
            SpreadsheetData.get(SpreadsheetUtils.cellCoordsToId(selectedCell))
                ?.formula ?? "";

        formula.focus();
        formula.setValue(cellFormula);

        formula.ref.current?.setSelectionRange(
            cellFormula.length,
            cellFormula.length,
        );
    }, [selectedCell, formula]);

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

    useEffect(() => {
        if (!selectedCell) return;
        if (isChangingCell) {
            return setIsChangingCell(false);
        }

        const cellId = SpreadsheetUtils.cellCoordsToId(selectedCell);
        SpreadsheetData.update(cellId, { formula: formula.value });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedCell, formula.value]);

    useEffect(() => {
        if (formula.isFocused) return;
        setIsEvaluating(true);
        engine.reevaluate();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [spreadsheet.data, formula.isFocused]);

    useEffect(() => {
        if (isEvaluating) {
            return setIsEvaluating(false);
        }

        engine.evaluate(stepper.step);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stepper.step, isEvaluating]);

    const onDragRelease = useCallback(() => {
        if (
            !selection.normalized?.start ||
            !selection.normalized?.end ||
            !selection.selection?.start
        )
            return;

        const copyCell = selection.selection.start;
        const copyCellCoords = SpreadsheetUtils.cellIdToCoords(copyCell);

        const startCellCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized?.start,
        );
        const endCellCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized?.end,
        );

        const regex = /\$?[A-Z]+\$?\d+/g;

        for (let ri = startCellCoords.ri; ri <= endCellCoords.ri; ri++) {
            for (let ci = startCellCoords.ci; ci <= endCellCoords.ci; ci++) {
                if (ri === copyCellCoords.ri && ci === copyCellCoords.ci) {
                    continue;
                }

                const rowOffset = ri - copyCellCoords.ri;
                const colOffset = ci - copyCellCoords.ci;

                const newCellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });

                const copiedCellFormula =
                    SpreadsheetData.get(copyCell)?.formula ?? undefined;
                if (!copiedCellFormula) continue;

                const newFormula = copiedCellFormula.replace(regex, (match) =>
                    SpreadsheetUtils.shiftCellReference(
                        match,
                        colOffset,
                        rowOffset,
                    ),
                );

                SpreadsheetData.update(newCellId, { formula: newFormula });
            }
        }
    }, [selection]);

    return (
        <SpreadsheetWrapper
            data={cellData}
            onKeyDown={onKeyDown}
            onClick={onClick}
            onReferenceClick={onReferenceClick}
            onDragRelease={onDragRelease}
        />
    );
};
