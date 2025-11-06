import { Runtime, Timelapse } from "@/engine/runtime";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { Expression, Parser } from "./parser";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Processor {
    interface ProcessedCell {
        cellId: CellId;
        expression: Expression;
        currDependencies: Set<CellId>;
        prevDependencies: Set<CellId>;
        hasDefaultFormula: boolean;
    }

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
                ? (parsedFormula.default ?? parsedFormula.primary)
                : parsedFormula.primary;

        if (!formula) return undefined;

        const result = new Parser().parse(formula);

        return {
            cellId,
            expression: result.expression,
            currDependencies: result.currDependencies,
            prevDependencies: result.prevDependencies,
            hasDefaultFormula: !!parsedFormula.default,
        };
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
                throw new Error(
                    "Cell cannot reference its own value in the same time step",
                );
            }

            if (prevDependencies.has(cellId) && !hasDefaultFormula) {
                throw new Error(
                    "Cell cannot reference its own value in the previous time step without a default formula",
                );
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
                throw new Error(`Cycle detected in ${node}`);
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
            sorted.push(node);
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
        const processedCells = getProcessedCells(cells, step);
        const dependencyGraph = getDependencyGraph(processedCells);
        const sortedCells = topologicalSort(dependencyGraph);
        const sortedProcessedCells = getSortedProcessedCells(
            processedCells,
            sortedCells,
        );

        const runtime = new Runtime();

        for (const processedCell of sortedProcessedCells) {
            const { cellId, expression } = processedCell;
            const value = runtime.run(expression, step, steps, timelapse);

            if (timelapse.has(cellId) && step < timelapse.get(cellId)?.length) {
                continue;
            }

            timelapse.set(cellId, [...(timelapse.get(cellId) ?? []), value]);
        }

        return new Map(timelapse);
    };
}
