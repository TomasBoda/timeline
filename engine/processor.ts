import { Runtime, Timelapse, Value, ValueType } from "@/engine/runtime";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { Expression, Parser } from "./parser";

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Processor {
    // error cells
    interface ErrorCell {
        cellId: CellId;
        error: string;
    }

    let errorCells: ErrorCell[] = [];

    // parsing
    interface ParsedCell {
        cellId: CellId;
        default?: {
            expression: Expression;
            currDependencies: Set<CellId>;
            prevDependencies: Set<CellId>;
        };
        primary: {
            expression: Expression;
            currDependencies: Set<CellId>;
            prevDependencies: Set<CellId>;
        };
    }

    const getParsedCells = (cells: CellId[]): ParsedCell[] => {
        const parsedCells: ParsedCell[] = [];

        for (const cellId of cells) {
            const { formula } = SpreadsheetData.get(cellId);
            const { default: defaultFormula, primary: primaryFormula } =
                SpreadsheetUtils.parseFormula(formula);

            // static cell without formula
            if (!defaultFormula && !primaryFormula) {
                continue;
            }

            // cell must have at least primary formula
            if (!primaryFormula) {
                errorCells.push({ cellId, error: "Missing cell formula" });
                continue;
            }

            const parser = new Parser();
            let parsedCell: ParsedCell;

            try {
                const result = parser.parse(primaryFormula);

                parsedCell = {
                    cellId,
                    primary: {
                        expression: result.expression,
                        currDependencies: new Set(result.currDependencies),
                        prevDependencies: new Set(result.prevDependencies),
                    },
                };
            } catch (error) {
                errorCells.push({ cellId, error: error.message });
                continue;
            }

            if (!defaultFormula) {
                parsedCells.push(parsedCell);
                continue;
            }

            try {
                const result = parser.parse(defaultFormula);

                if (result.prevDependencies.size !== 0) {
                    errorCells.push({
                        cellId,
                        error: "Default formula cannot have previous dependencies",
                    });
                    continue;
                }

                parsedCell.default = {
                    expression: result.expression,
                    currDependencies: new Set(result.currDependencies),
                    prevDependencies: new Set(result.prevDependencies),
                };
            } catch (error) {
                errorCells.push({ cellId, error: error.message });
                continue;
            }

            parsedCells.push(parsedCell);
        }

        return parsedCells;
    };

    // dependency graph & topological sorting

    type DependencyGraph = Map<CellId, Set<CellId>>;

    const getDependencyGraph = (
        parsedCells: ParsedCell[],
        step: number,
    ): DependencyGraph => {
        const graph: DependencyGraph = new Map();

        for (const cell of parsedCells) {
            const { cellId } = cell;
            const hasDefaultFormula = !!cell.default;

            const formula =
                step === 0 ? (cell.default ?? cell.primary) : cell.primary;

            if (formula.currDependencies.has(cellId)) {
                errorCells.push({
                    cellId: cell.cellId,
                    error: "Cannot self-reference in the same time step",
                });
                continue;
            }

            if (formula.prevDependencies.has(cellId) && !hasDefaultFormula) {
                errorCells.push({
                    cellId,
                    error: "Cannot self-reference previous without a default formula",
                });
                continue;
            }

            graph.set(cellId, formula.currDependencies);
        }

        return graph;
    };

    const topologicalSort = (graph: DependencyGraph): CellId[] => {
        const sorted: CellId[] = [];

        const visited = new Set<CellId>();
        const visiting = new Set<CellId>();

        const dfs = (node: CellId) => {
            if (visited.has(node)) return;

            if (visiting.has(node)) {
                throw new Error(`Cycle detected in ${node}`, { cause: node });
            }

            visiting.add(node);

            const neighbors = graph.get(node);

            if (neighbors) {
                for (const neighbor of neighbors) {
                    dfs(neighbor);
                }
            }

            visiting.delete(node);
            visited.add(node);

            if (graph.has(node)) {
                sorted.push(node);
            }
        };

        for (const node of graph.keys()) {
            if (!visited.has(node)) {
                dfs(node);
            }
        }

        return sorted;
    };

    const getSortedCells = (
        parsedCells: ParsedCell[],
        step: number,
    ): ParsedCell[] => {
        const dependencyGraph = getDependencyGraph(parsedCells, step);
        const sortedCells = topologicalSort(dependencyGraph);

        return sortedCells.map((cellId) =>
            parsedCells.find((cell) => cell.cellId === cellId),
        );
    };

    // evaluation

    let spreadsheetCells: ParsedCell[] = [];

    export const process = (
        cells: CellId[],
        timelapse: Timelapse,
        step: number,
        key?: string,
    ) => {
        if (step === 0) {
            timelapse.clear();
        }

        errorCells = [];
        spreadsheetCells = [];

        const parsedCells = getParsedCells(cells);
        const sortedCells = getSortedCells(parsedCells, step);
        spreadsheetCells = [...sortedCells];

        for (const cell of spreadsheetCells) {
            const previous =
                timelapse.get(cell.cellId) ?? new Map<number, Value>();

            if (previous.has(step)) {
                continue;
            }

            const expression =
                step === 0
                    ? (cell.default ?? cell.primary).expression
                    : cell.primary.expression;

            try {
                const value = new Runtime().run(
                    expression,
                    step,
                    timelapse,
                    key,
                );
                previous.set(step, value);
                timelapse.set(cell.cellId, previous);
            } catch (error) {
                errorCells.push({
                    cellId: cell.cellId,
                    error: error.message,
                });
                continue;
            }
        }

        for (const cell of errorCells) {
            const previous =
                timelapse.get(cell.cellId) ?? new Map<number, Value>();
            previous.set(step, { type: ValueType.Error, value: cell.error });
            timelapse.set(cell.cellId, previous);
        }

        return new Map(timelapse);
    };
}
