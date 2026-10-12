import { SpreadsheetData } from "@/core/data";
import { DataContext, Runtime } from "@/core/spreadsheet-engine/runtime";
import { SheetCellId as CellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { Values } from "@/hooks/engine/useEngine";
import { Parser } from "../parser";
import { ErrorValue, ValueType } from "../runtime";
import { GRAPH, GraphNode } from "./graph";
import { BuildContext, RunContext } from "./types";
import { EngineUtils } from "./utils";

/** The spreadsheet engine module */
export namespace Engine {
    const runtime = new Runtime();

    const getValues = (): Values => {
        const values: Values = new Map();

        for (const [cellId, cellNode] of GRAPH.getGraph()) {
            values.set(cellId, {
                values: cellNode.values,
                type: cellNode.type,
            });
        }

        return values;
    };

    /**
     * Recursively marks the dependency subgraph of the given cell as dirty.
     * Dirty cells need to be re-evaluated as the root cell has been reconstructed
     * @param cellId root cell of the dirty subgraph
     */
    const markDirtyDependents = (cellId: CellId) => {
        const queue: CellId[] = [cellId];
        const visited = new Set<CellId>([cellId]);
        let head = 0;

        while (head < queue.length) {
            const currentCellId = queue[head++];
            const cellNode = GRAPH.get(currentCellId);
            if (!cellNode) continue;

            if (currentCellId !== cellId) {
                cellNode.dirty = true;
            }

            for (const dependent of cellNode.currDependents) {
                if (dependent !== cellId && !visited.has(dependent)) {
                    visited.add(dependent);
                    queue.push(dependent);
                }
            }
        }
    };

    /** Generates dependents of a cell node */
    const generateCellNodeDependents = (cellNode: GraphNode) => {
        const { cellId } = cellNode;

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
    };

    /** Generates dependents for the cell's dependencies */
    const generateCellNodeDependencyDependents = (cellNode: GraphNode) => {
        const { cellId } = cellNode;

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
    };

    /**
     * Constructs a new cell node and inserts it into the dependency graph
     * @param cellId ID of the cell to construct
     * @param buildContext context for building
     */
    const buildCell = (cellId: CellId, buildContext: BuildContext) => {
        const formula = SpreadsheetData.get(cellId)?.formula;
        if (!formula) return;

        const { primaryFormula, defaultFormula } =
            EngineUtils.getParsedFormula(formula);

        if (!primaryFormula) return;

        const { sheet } = SpreadsheetUtils.parseSheetCellId(cellId);

        const parser = new Parser(
            buildContext.aliases,
            buildContext.lambdas,
            sheet,
            buildContext.sheets,
        );

        let parsedPrimaryFormula: ReturnType<typeof parser.parse> | undefined;
        let parserError: string | undefined;

        try {
            parsedPrimaryFormula = parser.parse(primaryFormula);
        } catch (error) {
            parserError =
                error instanceof Error ? error.message : "Unknown error";
        }

        const primaryExpression = parsedPrimaryFormula?.expression;

        // keep the original parser error (e.g. unknown sheet/alias) if there is one
        if (!primaryExpression && !parserError) {
            parserError = `Failed to parse primary expression for cell ${cellId}`;
        }

        const cellNode: GraphNode = {
            cellId,
            type: primaryExpression
                ? EngineUtils.getCellType(primaryExpression)
                : "stateful",
            values: [],
            primaryExpression,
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

            if (!!parsedDefaultFormula) {
                cellNode.defaultExpression = parsedDefaultFormula.expression;
                cellNode.currDependencies = cellNode.currDependencies.union(
                    parsedDefaultFormula.currDependencies,
                );
                cellNode.prevDependencies = cellNode.prevDependencies.union(
                    parsedDefaultFormula.prevDependencies,
                );

                if (parsedDefaultFormula.prevDependencies.size > 0) {
                    cellNode.parserError = `Cannot use previous references in the default formula`;
                }
            }
        }

        if (cellNode.currDependencies.has(cellNode.cellId)) {
            cellNode.parserError = `Cannot self-reference current values`;
        }

        if (
            cellNode.prevDependencies.has(cellNode.cellId) &&
            !cellNode.defaultExpression
        ) {
            cellNode.parserError =
                "Cannot self-reference previous values without the default formula";
        }

        generateCellNodeDependents(cellNode);
        generateCellNodeDependencyDependents(cellNode);

        GRAPH.add(cellId, cellNode);

        markDirtyDependents(cellId);
    };

    type RunCellProps = {
        cellNode: GraphNode;
        step: number;
        dataContext: DataContext;
        runContext: RunContext;
    };

    /** Evaluates a constant cell at a specific time step */
    const runConstantCell = ({
        cellNode,
        step,
        dataContext,
        runContext,
    }: RunCellProps) => {
        if (cellNode.values.length > step) return;
        if (cellNode.values.length === 2) return;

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

    /** Evaluates a stateful cell at a specific time step */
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
        const cells = GRAPH.getNormalCells();
        const cycleCells = new Set<CellId>(GRAPH.getCycleCells());
        const pendingCells = new Set<CellId>(cells);
        const dataContext: DataContext = new Map();

        const runCell = (cellId: CellId) => {
            const cellNode = GRAPH.get(cellId);
            if (!cellNode) return;

            if (cellNode.parserError) {
                cellNode.values.push({
                    type: ValueType.Error,
                    value: cellNode.parserError,
                });
                return;
            }

            // recursively evaluate cell dependencies
            for (const currDependency of cellNode.currDependencies) {
                // skip cyclic dependencies
                if (cycleCells.has(currDependency)) continue;
                // delete cell from pending cells to avoid infinite recursion
                pendingCells.delete(currDependency);
                // evaluate dependency
                runCell(currDependency);
            }

            // if cell is dirty from construction, we must reevaluate it
            if (cellNode.dirty) {
                cellNode.values = [];
                cellNode.dirty = false;
            }

            dataContext.clear();

            for (const dependency of new Set([
                ...cellNode.currDependencies,
                ...cellNode.prevDependencies,
            ])) {
                if (dataContext.has(dependency)) continue;

                const node = GRAPH.get(dependency);
                if (!node) continue;

                dataContext.set(dependency, {
                    values: node.values,
                    type: node.type,
                });
            }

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

        while (pendingCells.size > 0) {
            const cellId = pendingCells.values().next().value;
            if (!cellId) continue;

            pendingCells.delete(cellId);
            runCell(cellId);
        }

        const cycleErrorValue: ErrorValue = {
            type: ValueType.Error,
            value: "Cycle detected at " + GRAPH.getCycleCells().join(" → "),
        };

        for (const cellId of GRAPH.getCycleCells()) {
            const cellNode = GRAPH.get(cellId);
            if (!cellNode) continue;

            if (cellNode.values.length > step) {
                cellNode.values[step] = cycleErrorValue;
            } else {
                cellNode.values.push(cycleErrorValue);
            }
        }

        return getValues();
    };

    /** Resets all cells values */
    const reset = () => {
        for (const cellNode of GRAPH.getGraph().values()) {
            cellNode.values = [];
        }
    };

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
     * @param cells sheet-qualified IDs of the cells to build
     * @param step current step of the simulation
     * @param buildContext context for building
     * @param runContext context for running
     * @returns values of spreadsheet cells
     */
    export const build = (
        cells: CellId[],
        step: number,
        buildContext: BuildContext,
        runContext: RunContext,
    ) => {
        for (const cellId of cells) {
            buildCell(cellId, buildContext);
        }

        let values: Values = new Map();
        for (let i = 0; i <= step; i++) {
            values = runStep(i, runContext);
        }
        return values;
    };

    /**
     * Removes all cell nodes from the graph and builds the given cells from scratch
     * (used when sheets are renamed or removed, or when the project is loaded)
     * @param cells sheet-qualified IDs of the cells to build
     * @param step current step of the simulation
     * @param buildContext context for building
     * @param runContext context for running
     * @returns values of spreadsheet cells
     */
    export const rebuild = (
        cells: CellId[],
        step: number,
        buildContext: BuildContext,
        runContext: RunContext,
    ) => {
        GRAPH.clear();
        return build(cells, step, buildContext, runContext);
    };

    /**
     * Removes a specific cell node from the graph
     * @param cellId sheet-qualified ID of the cell to remove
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
