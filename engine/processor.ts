import { Runtime, Timelapse, Value, ValueType } from "@/engine/runtime";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { Expression, Parser } from "./parser";

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Processor {
    interface ProcessedCell {
        cellId: CellId;
        expression: Expression;
        currDependencies: Set<CellId>;
        prevDependencies: Set<CellId>;
        hasDefaultFormula: boolean;
    }

    interface ErrorCell {
        cellId: CellId;
        error: string;
    }

    let errorCells: ErrorCell[] = [];

    export const getParsedFormula = (cellId: CellId, step: number) => {
        const cellFormula = SpreadsheetData.get(cellId).formula;
        const parsedFormula = SpreadsheetUtils.parseFormula(cellFormula);
        return step === 0
            ? (parsedFormula.default ?? parsedFormula.primary)
            : parsedFormula.primary;
    };

    export const getProcessedCell = (
        cellId: CellId,
        step: number,
    ): ProcessedCell => {
        const cellFormula = SpreadsheetData.get(cellId).formula;
        const parsedFormula = SpreadsheetUtils.parseFormula(cellFormula);

        const formula =
            step === 0
                ? // use default formula in the first step
                  (parsedFormula.default ?? parsedFormula.primary)
                : // use primary formula in subsequent steps
                  parsedFormula.primary;

        if (!formula) return undefined;

        try {
            const result = new Parser().parse(formula);

            return {
                cellId,
                expression: result.expression,
                currDependencies: result.currDependencies,
                prevDependencies: result.prevDependencies,
                hasDefaultFormula: !!parsedFormula.default,
            };
        } catch (error) {
            errorCells.push({ cellId, error: error.message });
            return undefined;
        }
    };

    const getProcessedCells = (
        cells: CellId[],
        step: number,
    ): ProcessedCell[] => {
        return cells
            .map((cell) => getProcessedCell(cell, step))
            .filter((cell) => !!cell);
    };

    type DependencyGraph = Map<CellId, Set<CellId>>;

    const getDependencyGraph = (
        processedCells: ProcessedCell[],
    ): DependencyGraph => {
        const graph: DependencyGraph = new Map();

        for (const cell of processedCells) {
            const {
                cellId,
                currDependencies,
                prevDependencies,
                hasDefaultFormula,
            } = cell;

            if (currDependencies.has(cellId)) {
                errorCells.push({
                    cellId,
                    error: "Cannot self-reference in the same time step",
                });
                continue;
            }

            if (prevDependencies.has(cellId) && !hasDefaultFormula) {
                errorCells.push({
                    cellId,
                    error: "Cannot self-reference previous without a default formula",
                });
                continue;
            }

            graph.set(cellId, currDependencies);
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

    const getSortedProcessedCells = (
        processedCells: ProcessedCell[],
        sortedCells: CellId[],
    ): ProcessedCell[] => {
        return sortedCells
            .map((cellId) =>
                processedCells.find((cell) => cell.cellId === cellId),
            )
            .filter((cell) => !!cell);
    };

    export const process = (
        cells: CellId[],
        timelapse: Timelapse,
        step: number,
        steps: number,
    ) => {
        if (step === 0) {
            timelapse.clear();
            errorCells = [];
        }

        // transform cells & parse formulas
        const processedCells = getProcessedCells(cells, step);
        // build dependency graph
        const dependencyGraph = getDependencyGraph(processedCells);

        // sort cells topologically
        let sortedCells: CellId[] = [];

        let ok = false;
        while (!ok) {
            try {
                sortedCells = topologicalSort(dependencyGraph);
                ok = true;
            } catch (error) {
                const cellId = error.cause as CellId;

                errorCells.push({
                    cellId,
                    error: error.message,
                });
                dependencyGraph.delete(cellId);
            }
        }

        // sort processed cells based on the topological ordering
        const sortedProcessedCells = getSortedProcessedCells(
            processedCells,
            sortedCells,
        );

        const runtime = new Runtime();

        for (const processedCell of sortedProcessedCells) {
            const { cellId, expression } = processedCell;

            if (timelapse.has(cellId) && step < timelapse.get(cellId)?.length) {
                continue;
            }

            let value: Value;

            try {
                value = runtime.run(expression, step, steps, timelapse);
            } catch (error) {
                value = { type: ValueType.Error, value: error.message };
            }

            timelapse.set(cellId, [...(timelapse.get(cellId) ?? []), value]);
        }

        for (const errorCell of errorCells) {
            timelapse.set(errorCell.cellId, [
                ...(timelapse.get(errorCell.cellId) ?? []),
                { type: ValueType.Error, value: errorCell.error },
            ]);
        }

        return new Map(timelapse);
    };
}
