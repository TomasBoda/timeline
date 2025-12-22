import { Runtime, Timelapse, Value, ValueType } from "@/engine/runtime";
import { Aliases } from "@/hooks/useAliases";
import { Lambdas } from "@/hooks/useLambdas";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { Analyzer } from "../analyzer";
import { Expression } from "../parser";
import { CellState, ErrorCell, ParsedCell, PrevMap, StateMap } from "./types";
import { EngineUtils } from "./utils";

export namespace Engine {
    let spreadsheetCells: ParsedCell[] = [];
    let errorCells: ErrorCell[] = [];

    let stateMap: StateMap = new Map();
    let prevMap: PrevMap = new Map();

    export const getStateMap = () => {
        return stateMap;
    };

    // evaluation

    interface EvaluatorState {
        cell: ParsedCell;
        timelapse: Timelapse;
        step: number;
    }

    interface EvaluatorFunctionProps {
        expression: Expression;
        previous: Map<number, Value>;
    }

    type EvaluatorFunction = (props: EvaluatorFunctionProps) => void;

    /**
     * Helper function to evaluate a cell with an exception handler.
     * Prepares arguments for the evaluation callback and handles
     * exceptions in case of errors are thrown by the callback.
     */
    const evaluateCellWithException = (
        { cell, timelapse, step }: EvaluatorState,
        evaluator: EvaluatorFunction,
    ) => {
        const previous = timelapse.get(cell.cellId) ?? new Map<number, Value>();
        const expression =
            step === 0
                ? (cell.default ?? cell.primary).expression
                : cell.primary.expression;

        try {
            evaluator({ expression, previous });
        } catch (error) {
            const message =
                error instanceof Error ? error.message : "Unknown error";

            errorCells.push({ cellId: cell.cellId, error: message });
        }
    };

    interface EvaluateConstantCellProps {
        cell: ParsedCell;
        timelapse: Timelapse;
        step: number;
        runtime: Runtime;
        keyPress?: string;
        keyHold?: string;
    }

    /**
     * Evaluates a constant spreadsheet cell.
     * This function mutates the timelapse object passed as a parameter.
     * This function also mutates the `errorCells` array.
     */
    const evaluateConstantCell = ({
        cell,
        timelapse,
        step,
        runtime,
        keyPress,
        keyHold,
    }: EvaluateConstantCellProps) => {
        // constant cells are evaluated only in the 1. and 2. step
        if (step !== 0 && step !== 1) return;

        evaluateCellWithException(
            { cell, timelapse, step },
            ({ expression, previous }) => {
                const value = runtime.run(
                    expression,
                    step,
                    timelapse,
                    keyPress,
                    keyHold,
                );
                previous.set(step, value);
                timelapse.set(cell.cellId, previous);
            },
        );
    };

    interface EvaluateStatelessCellProps {
        cell: ParsedCell;
        timelapse: Timelapse;
        step: number;
        runtime: Runtime;
        keyPress?: string;
        keyHold?: string;
    }

    /**
     * Evaluates a stateless spreadsheet cell
     * This function mutates the timelapse object passed as a parameter.
     * This function also mutates the `errorCells` array.
     */
    const evaluateStatelessCell = ({
        cell,
        timelapse,
        step,
        runtime,
        keyPress,
        keyHold,
    }: EvaluateStatelessCellProps) => {
        evaluateCellWithException(
            { cell, timelapse, step },
            ({ expression, previous }) => {
                const value = runtime.run(
                    expression,
                    step,
                    timelapse,
                    keyPress,
                    keyHold,
                );
                previous.clear();
                previous.set(step, value);
                timelapse.set(cell.cellId, previous);
            },
        );
    };

    interface EvaluateStatefulCellProps {
        cell: ParsedCell;
        timelapse: Timelapse;
        step: number;
        runtime: Runtime;
        powerMode: boolean;
        keyPress?: string;
        keyHold?: string;
    }

    /**
     * Evaluates a stateful spreadsheet cell
     * This function mutates the timelapse object passed as a parameter.
     * This function also mutates the `errorCells` array.
     */
    const evaluateStatefulCell = ({
        cell,
        timelapse,
        step,
        runtime,
        powerMode,
        keyPress,
        keyHold,
    }: EvaluateStatefulCellProps) => {
        evaluateCellWithException(
            { cell, timelapse, step },
            ({ expression, previous }) => {
                const value = runtime.run(
                    expression,
                    step,
                    timelapse,
                    keyPress,
                    keyHold,
                );

                previous.set(step, value);

                // if power mode is enabled, remove values from previous steps that are not needed anymore
                if (powerMode && step > prevMap.get(cell.cellId)!) {
                    previous.delete(step - prevMap.get(cell.cellId)! - 1);
                }

                timelapse.set(cell.cellId, previous);
            },
        );
    };

    interface EvaluateCellProps {
        cell: ParsedCell;
        timelapse: Timelapse;
        step: number;
        runtime: Runtime;
        powerMode: boolean;
        keyPress?: string;
        keyHold?: string;
    }

    /**
     * Evaluates a single spreadsheet cell
     */
    const evaluateCell = ({
        cell,
        timelapse,
        step,
        runtime,
        powerMode,
        keyPress,
        keyHold,
    }: EvaluateCellProps) => {
        const state = stateMap.get(cell.cellId);

        switch (state) {
            case CellState.Constant: {
                return evaluateConstantCell({
                    cell,
                    timelapse,
                    step,
                    runtime,
                    keyPress,
                    keyHold,
                });
            }
            case CellState.Stateless: {
                return evaluateStatelessCell({
                    cell,
                    timelapse,
                    step,
                    runtime,
                    keyPress,
                    keyHold,
                });
            }
            case CellState.Stateful: {
                return evaluateStatefulCell({
                    cell,
                    timelapse,
                    step,
                    runtime,
                    powerMode,
                    keyPress,
                    keyHold,
                });
            }
        }
    };

    interface EvaluateProps {
        cells: CellId[];
        timelapse: Timelapse;
        step: number;
        aliases: Aliases;
        lambdas: Lambdas;
        powerMode: boolean;
        keyPress?: string;
        keyHold?: string;
    }

    /**
     * Evaluates the spreadsheet cells and returns a new timelapse object.
     * This function is the entry point for the engine evaluation.
     */
    export const evaluate = (props: EvaluateProps) => {
        const { cells, timelapse, step, aliases, lambdas, ...config } = props;

        // clear the engine state in the first step
        if (step === 0) {
            timelapse.clear();
            errorCells = [];
            spreadsheetCells = [];
            stateMap = new Map();
            prevMap = new Map();
        }

        // parse and sort only in first and second step (default and primary formulas)
        if (step === 0 || step === 1) {
            // parse and sort cells
            const parsedCells = EngineUtils.getParsedCells({
                cells,
                aliases,
                lambdas,
                errorCells,
            });
            spreadsheetCells = EngineUtils.getSortedCells({
                parsedCells,
                step,
                errorCells,
            });

            // generate state map
            stateMap = EngineUtils.getCellStateMap(spreadsheetCells, step);
            // generate prev map
            prevMap = config.powerMode
                ? EngineUtils.getCellPrevMap(spreadsheetCells)
                : new Map();

            Analyzer.analyze(
                spreadsheetCells.map((cell) => cell.cellId),
                step,
                aliases,
                lambdas,
            );
        }

        const runtime = new Runtime();

        // evaluate spreadsheet cells
        for (const cell of spreadsheetCells) {
            evaluateCell({
                cell,
                timelapse,
                step,
                runtime,
                ...config,
            });
        }

        // add erronous cells to timelapse
        for (const cell of errorCells) {
            const previous =
                timelapse.get(cell.cellId) ?? new Map<number, Value>();
            previous.set(step, { type: ValueType.Error, value: cell.error });
            timelapse.set(cell.cellId, previous);
        }

        return new Map(timelapse);
    };
}
