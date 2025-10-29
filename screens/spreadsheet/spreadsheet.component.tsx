"use client";

import { Model } from "@/api/model";
import { ValueType } from "@/engine/runtime/runtime.model";
import { useClipboard } from "@/hooks/useClipboard";
import { useCommand } from "@/hooks/useCommand";
import { useDialog } from "@/hooks/useDialog";
import { useEngine } from "@/hooks/useEngine";
import { useFormula } from "@/hooks/useFormula";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { useStepper } from "@/hooks/useStepper";
import { useTimelapse } from "@/hooks/useTimelapse";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSelection } from "../../hooks/useSelection";
import { SpreadsheetWrapper } from "./engine/spreadsheet.wrapper";
import { COLS, ROWS } from "./spreadsheet.constants";
import { SpreadsheetData } from "./spreadsheet.data";
import { Cell, CellId, SpreadsheetDataType } from "./spreadsheet.model";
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
    }, [selection.selection?.start]);

    const cellData: CellData[] = useMemo(() => {
        return Object.entries(spreadsheet.data).map(([key, data]) => {
            const cellId = key as CellId;
            const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

            const formulaValue = data?.formula ?? undefined;
            const timelapseValue =
                timelapse.timelapse.get(cellId)?.[stepper.step] ?? undefined;

            const formattedValue = timelapseValue
                ? SpreadsheetUtils.getFormattedCellValue(timelapseValue)
                : undefined;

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
    user: Model.User;
    project?: Model.Project;
    projects: Model.Project[];
}

const useSpreadsheetKeyboard = ({
    user,
    project,
    projects,
}: UseSpreadsheetKeyboardProps) => {
    const dialog = useDialog();
    const command = useCommand();

    const onKeyDown = useCallback((event: KeyboardEvent) => {
        if (event.metaKey) {
            if (event.key === "s") {
                event.preventDefault();
                dialog.open("save-dialog", { user, project });
                return;
            }

            if (event.key === "b") {
                event.preventDefault();
                window.location.href = "/spreadsheet";
                return;
            }

            if (event.key === "k") {
                event.preventDefault();
                command.open(projects);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [onKeyDown]);
};

interface SpreadsheetProps {
    user: Model.User;
    project?: Model.Project;
    projects: Model.Project[];
}

export const Spreadsheet = ({ user, project, projects }: SpreadsheetProps) => {
    const spreadsheet = useSpreadsheet();
    const formula = useFormula();
    const selection = useSelection();
    const clipboard = useClipboard();
    const stepper = useStepper();
    const engine = useEngine();
    const cellData = useCellData();

    useSpreadsheetKeyboard({ user, project, projects });

    const [isChangingCell, setIsChangingCell] = useState<boolean>(false);
    const [isEvaluating, setIsEvaluating] = useState<boolean>(true);

    useEffect(() => {
        if (!project || !spreadsheet.initialized) return;

        const data: SpreadsheetDataType = { ...project.data };
        SpreadsheetData.init(data);
    }, [project, spreadsheet.initialized]);

    const selectedCell = useMemo(() => {
        if (!selection.selection?.start) return undefined;
        return SpreadsheetUtils.cellIdToCoords(selection.selection.start);
    }, [selection.selection?.start]);

    const onClick = useCallback(
        (cellId: CellId) => {
            const data = spreadsheet.data[cellId];
            setIsChangingCell(true);
            formula.setValue(data?.formula ?? "");
        },
        [spreadsheet.data, formula],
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

    const onKeyDown = useCallback(
        (event: React.KeyboardEvent) => {
            if (formula.isFocused) return;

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

            formula.focus();

            const cellFormula =
                SpreadsheetData.get(
                    SpreadsheetUtils.cellCoordsToId(selectedCell),
                )?.formula ?? "";
            formula.ref.current?.setSelectionRange(
                cellFormula.length,
                cellFormula.length,
            );
        },
        [
            formula,
            selectedCell,
            onSelectAll,
            onCellCopy,
            onCellPaste,
            onBackspace,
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

    return (
        <SpreadsheetWrapper
            data={cellData}
            onClick={onClick}
            onKeyDown={onKeyDown}
        />
    );
};
