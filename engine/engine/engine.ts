import { DataContext, Runtime } from "@/engine/runtime";
import { Values } from "@/hooks/useEngine";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { Parser } from "../parser";
import { ErrorValue, ValueType } from "../runtime";
import { GRAPH, GraphNode, GraphNodeDependencies } from "./graph";
import { BuildContext, RunContext } from "./types";
import { EngineUtils } from "./utils";

export namespace Engine {
    const runtime = new Runtime();

    /**
     * Recursively marks the dependency subgraph of the given cell as dirty
     * Dirty cells need to be reevaluated as the root cell has been reconstructed
     * @param cellId root cell of the dirty subgraph
     */
    const markDirtyDependents = (cellId: CellId) => {
        const queue: CellId[] = [cellId];

        while (queue.length > 0) {
            // get the next cell from the queue
            const currentCellId = queue.shift();
            if (!currentCellId) continue;

            // get the cell graph node
            const cellNode = GRAPH.get(currentCellId);
            if (!cellNode) continue;

            // mark the cell as dirty if it is not the root cell (skip cycles)
            if (currentCellId !== cellId) {
                cellNode.dirty = true;
            }

            // push the current cell's dependents to the queue
            const dependents = new Set(cellNode.currDependents);
            dependents.delete(cellId);
            queue.push(...dependents);
        }
    };

    /**
     * Constructs data context from the given cell's dependencies
     * Data context is used for cell's evaluation
     * @param dependencies dependencies of the cell
     * @returns data context object
     */
    const getDataContext = (
        dependencies: GraphNodeDependencies,
    ): DataContext => {
        const dataContext: DataContext = new Map();

        for (const currDependency of dependencies) {
            const currDepNode = GRAPH.get(currDependency);
            if (!currDepNode) continue;

            const currDepValues = currDepNode.values;
            dataContext.set(currDependency, currDepValues);
        }

        return dataContext;
    };

    /**
     * Constructs map of cell IDs and their values from the graph
     * @returns values map
     */
    const getValues = (): Values => {
        const values: Values = new Map();

        for (const [cellId, cellNode] of GRAPH.getGraph()) {
            values.set(cellId, cellNode.values);
        }

        return values;
    };

    const getParsedFormula = (formula: string) => {
        const parsedFormula = SpreadsheetUtils.parseFormula(formula);
        const primaryFormula = parsedFormula.primary;
        const defaultFormula = parsedFormula.default;

        return { primaryFormula, defaultFormula };
    };

    // constructs a new cell node and adds it to the graph
    const buildCell = (cellId: CellId, buildContext: BuildContext) => {
        const formula = SpreadsheetData.get(cellId)?.formula;
        if (!formula) return;

        const { primaryFormula, defaultFormula } = getParsedFormula(formula);

        if (!primaryFormula) return;

        const parser = new Parser(buildContext.aliases, buildContext.lambdas);

        let parsedPrimaryFormula: ReturnType<typeof parser.parse> | undefined;
        let parserError: string | undefined;

        try {
            parsedPrimaryFormula = parser.parse(primaryFormula);
        } catch (error) {
            parserError =
                error instanceof Error ? error.message : "Unknown error";
        }

        const cellNode: GraphNode = {
            cellId,
            // dummy value for now, is updated below
            type: "constant",
            values: [],
            primaryExpression: parsedPrimaryFormula?.expression,
            parserError,
            currDependencies: new Set(parsedPrimaryFormula?.currDependencies),
            prevDependencies: new Set(parsedPrimaryFormula?.prevDependencies),
            currDependents: new Set(),
            prevDependents: new Set(),
            dirty: false,
        };

        if (defaultFormula && !parserError) {
            let parsedDefaultFormula:
                | ReturnType<typeof parser.parse>
                | undefined;

            try {
                parsedDefaultFormula = parser.parse(defaultFormula);
            } catch (error) {
                parserError =
                    error instanceof Error ? error.message : "Unknown error";
            }

            cellNode.defaultExpression = parsedDefaultFormula?.expression;

            cellNode.currDependencies = cellNode.currDependencies.union(
                parsedDefaultFormula?.currDependencies ?? new Set(),
            );
            cellNode.prevDependencies = cellNode.prevDependencies.union(
                parsedDefaultFormula?.prevDependencies ?? new Set(),
            );
        }

        // add dependents to the current cell node
        for (const graphNode of GRAPH.getGraph().values()) {
            if (graphNode.currDependencies.has(cellId)) {
                cellNode.currDependents.add(graphNode.cellId);
            }

            if (graphNode.prevDependencies.has(cellId)) {
                cellNode.prevDependents.add(graphNode.cellId);
            }

            // IMPORTANT: remove possibly outdated dependents of this cell from other cells
            if (graphNode.cellId !== cellId) {
                graphNode.currDependents.delete(cellId);
                graphNode.prevDependents.delete(cellId);
            }
        }

        // add current dependents to dependencies
        for (const currDependency of cellNode.currDependencies) {
            const graphNode = GRAPH.get(currDependency);
            if (!graphNode) continue;
            graphNode.currDependents.add(cellId);
        }

        // add previous dependents to dependencies
        for (const prevDependency of cellNode.prevDependencies) {
            const graphNode = GRAPH.get(prevDependency);
            if (!graphNode) continue;
            graphNode.prevDependents.add(cellId);
        }

        if (cellNode.primaryExpression) {
            // IMPORTANT: cell type is important only for the primary formula
            cellNode.type = EngineUtils.getCellType(cellNode.primaryExpression);
        }

        GRAPH.add(cellId, cellNode);

        markDirtyDependents(cellId);
    };

    type RunCellProps = {
        cellNode: GraphNode;
        step: number;
        dataContext: DataContext;
        runContext: RunContext;
    };

    // evaluates a constant cell
    const runConstantCell = ({
        cellNode,
        step,
        dataContext,
        runContext,
    }: RunCellProps) => {
        if (cellNode.values.length === 2) {
            return;
        }

        const expression = EngineUtils.getCurrentExpression(cellNode, step);

        if (!expression) return;

        try {
            const value = runtime.run(
                expression,
                step,
                dataContext,
                runContext.keyPress,
                runContext.keyHold,
            );

            cellNode.values.push(value);
        } catch (error) {
            const errorValue: ErrorValue = {
                type: ValueType.Error,
                value: error instanceof Error ? error.message : "Unknown error",
            };

            if (step === 0) {
                if (cellNode.values.length === 0) {
                    cellNode.values.push(errorValue);
                    return;
                }

                cellNode.values[0] = errorValue;
                return;
            }

            if (step === 1) {
                if (cellNode.values.length === 1) {
                    cellNode.values.push(errorValue);
                    return;
                }

                cellNode.values[1] = errorValue;
                return;
            }
        }
    };

    // evaluates a stateful cell
    const runStatefulCell = ({
        cellNode,
        step,
        dataContext,
        runContext,
    }: RunCellProps) => {
        if (cellNode.values.length > step) return;

        const expression = EngineUtils.getCurrentExpression(cellNode, step);

        if (!expression) return;

        try {
            const value = runtime.run(
                expression,
                step,
                dataContext,
                runContext.keyPress,
                runContext.keyHold,
            );

            cellNode.values.push(value);
        } catch (error) {
            cellNode.values.push({
                type: ValueType.Error,
                value: error instanceof Error ? error.message : "Unknown error",
            });
        }
    };

    /**
     * Evaluates a single step of the simulation
     * @param step step to evaluate
     * @param runContext context for evaluation
     * @returns values of spreadsheet cells
     */
    const runStep = (step: number, runContext: RunContext) => {
        let cells = [...GRAPH.getNormalCells()];

        const runCell = (cellId: CellId) => {
            // get current cell graph node
            const cellNode = GRAPH.get(cellId);
            if (!cellNode) return;

            if (cellNode.parserError) {
                cellNode.values.push({
                    type: ValueType.Error,
                    value: cellNode.parserError,
                });
                return;
            }

            // recursively evaluate dependencies
            for (const currDependency of cellNode.currDependencies) {
                // skip cyclic dependencies
                if (GRAPH.getCycleCells().includes(currDependency)) continue;

                // remove dependency from the cell queue
                cells = cells.filter(
                    (pendingCellId) => pendingCellId !== currDependency,
                );

                runCell(currDependency);
            }

            // if cell is dirty from construction, we must reevaluate it
            if (cellNode.dirty) {
                cellNode.values = [];
                cellNode.dirty = false;
            }

            const dataContext: DataContext = getDataContext(
                new Set([
                    ...cellNode.currDependencies,
                    ...cellNode.prevDependencies,
                ]),
            );

            const props: RunCellProps = {
                cellNode,
                step,
                dataContext,
                runContext,
            };

            switch (cellNode.type) {
                case "constant":
                    runConstantCell(props);
                    break;
                case "stateful":
                    runStatefulCell(props);
                    break;
                default:
                    throw new Error(`Unsupported cell type: ${cellNode.type}`);
            }
        };

        // run all cells
        while (cells.length > 0) {
            const cellId = cells.pop();
            if (!cellId) continue;
            runCell(cellId);
        }

        for (const cellId of GRAPH.getCycleCells()) {
            const cellNode = GRAPH.get(cellId);
            if (!cellNode) continue;

            const errorValue: ErrorValue = {
                type: ValueType.Error,
                value: "Cycle detected at " + GRAPH.getCycleCells().join(" → "),
            };

            if (cellNode.values.length > step) {
                cellNode.values[step] = errorValue;
            } else {
                cellNode.values.push(errorValue);
            }
        }

        return getValues();
    };

    // resets all cells values
    const reset = () => {
        for (const cellNode of GRAPH.getGraph().values()) {
            cellNode.values = [];
        }
    };

    // public API

    /**
     * Run a specific step of the simulation
     * @param step step to run
     * @param runContext context
     * @returns values of spreadsheet cells
     */
    export const run = (step: number, runContext: RunContext) => {
        if (step === 0) reset();
        return runStep(step, runContext);
    };

    /**
     * Build a specific cell node and insert it into the graph
     * Also runs affected cells up to the current step
     * @param cellId ID of the cell to build
     * @param step current step of the simulation
     * @param buildContext context for building
     * @param runContext context for running
     * @returns values of spreadsheet cells
     */
    export const build = (
        cellId: CellId,
        step: number,
        buildContext: BuildContext,
        runContext: RunContext,
    ) => {
        buildCell(cellId, buildContext);

        let values: Values = new Map();
        for (let i = 0; i <= step; i++) {
            values = runStep(i, runContext);
        }
        return values;
    };

    /**
     * Removes a specific cell node from the graph
     * @param cellId ID of the cell to remove
     */
    export const remove = (cellId: CellId) => {
        GRAPH.remove(cellId);

        // remove dependents of the removed cell from other cells
        for (const graphNode of GRAPH.getGraph().values()) {
            graphNode.currDependents.delete(cellId);
            graphNode.prevDependents.delete(cellId);
        }
    };
}
