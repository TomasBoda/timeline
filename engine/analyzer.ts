import { Aliases } from "@/hooks/useAliases";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import {
    BinaryExpression,
    CallExpression,
    CellLiteral,
    CellRangeLiteral,
    Expression,
    NodeType,
    Parser,
    RelationalExpression,
    UnaryExpression,
} from "./parser";
import { NumberValue, Runtime, ValueType } from "./runtime";
import { Lambdas } from "@/hooks/useLambdas";

export namespace Analyzer {
    let aliases: Aliases = new Map();
    let lambdas: Lambdas = new Map();

    // formula processing

    interface ProcessedCell {
        cellId: CellId;
        expression: Expression;
    }

    const getProcessedCells = (
        cells: CellId[],
        step: number,
    ): ProcessedCell[] => {
        const processedCells: ProcessedCell[] = [];

        const cellsWithFormulas = cells.map((cellId) => ({
            cellId,
            formula: SpreadsheetData.get(cellId).formula,
        }));

        for (const { cellId, formula } of cellsWithFormulas) {
            if (formula.trim() === "" || !formula.trim().startsWith("="))
                continue;

            const parsedFormula = SpreadsheetUtils.parseFormula(formula);

            const currentFormula =
                step === 0
                    ? (parsedFormula.default ?? parsedFormula.primary)
                    : parsedFormula.primary;

            if (!currentFormula)
                throw new Error("Analyzer: formula is required");

            const { expression } = new Parser(aliases, lambdas).parse(
                currentFormula,
            );

            processedCells.push({ cellId, expression });
        }

        return processedCells;
    };

    // dependency processing

    interface CellDependency {
        cellId: CellId;
        time?: Expression;
    }

    const getCellDependencies = (expression: Expression): CellDependency[] => {
        const queue: Expression[] = [expression];
        const dependencies: CellDependency[] = [];

        while (queue.length > 0) {
            const expression = queue.shift();
            if (!expression) continue;

            switch (expression.type) {
                case NodeType.BinaryExpression: {
                    const binaryExpression = expression as BinaryExpression;
                    queue.push(binaryExpression.left);
                    queue.push(binaryExpression.right);
                    break;
                }
                case NodeType.UnaryExpression: {
                    const unaryExpression = expression as UnaryExpression;
                    queue.push(unaryExpression.value);
                    break;
                }
                case NodeType.RelationalExpression: {
                    const relationalExpression =
                        expression as RelationalExpression;
                    queue.push(relationalExpression.left);
                    queue.push(relationalExpression.right);
                    break;
                }
                case NodeType.CallExpression: {
                    const callExpression = expression as CallExpression;
                    queue.push(...callExpression.args);
                    break;
                }
                case NodeType.CellLiteral: {
                    const cellLiteral = expression as CellLiteral;

                    const cellId = cellLiteral.value.id;
                    const time =
                        cellLiteral.time?.end ?? cellLiteral.time?.start;

                    dependencies.push({ cellId, time });

                    break;
                }
                case NodeType.CellRangeLiteral: {
                    const cellRangeLiteral = expression as CellRangeLiteral;

                    const start = cellRangeLiteral.left.coords;
                    const end = cellRangeLiteral.right.coords;

                    for (let ri = start.ri; ri <= end.ri; ri++) {
                        for (let ci = start.ci; ci <= end.ci; ci++) {
                            const cellId = SpreadsheetUtils.cellCoordsToId({
                                ri,
                                ci,
                            });

                            const time =
                                cellRangeLiteral.time?.end ??
                                cellRangeLiteral.time?.start;

                            dependencies.push({ cellId, time });
                        }
                    }

                    break;
                }
            }
        }

        return dependencies;
    };

    // time evaluation

    const getFlatAST = (expression: Expression) => {
        const queue: Expression[] = [expression];
        const nodes: Expression[] = [];

        while (queue.length > 0) {
            const expression = queue.shift();
            if (!expression) continue;

            nodes.push(expression);

            switch (expression.type) {
                case NodeType.BinaryExpression: {
                    const binaryExpression = expression as BinaryExpression;
                    queue.push(binaryExpression.left);
                    queue.push(binaryExpression.right);
                    break;
                }
                case NodeType.UnaryExpression: {
                    const unaryExpression = expression as UnaryExpression;
                    queue.push(unaryExpression.value);
                    break;
                }
                case NodeType.RelationalExpression: {
                    const relationalExpression =
                        expression as RelationalExpression;
                    queue.push(relationalExpression.left);
                    queue.push(relationalExpression.right);
                    break;
                }
                case NodeType.CallExpression: {
                    const callExpression = expression as CallExpression;
                    queue.push(...callExpression.args);
                    break;
                }
            }
        }

        return nodes;
    };

    const evaluateTimeExpression = (expression: Expression): number => {
        const nodes = getFlatAST(expression);
        const isConstant = nodes.every((node) =>
            [
                NodeType.NumericLiteral,
                NodeType.BinaryExpression,
                NodeType.UnaryExpression,
            ].includes(node.type),
        );

        if (!isConstant) return Infinity;

        try {
            const value = new Runtime().run(expression, 0, new Map());
            if (value.type !== ValueType.Number) return Infinity;
            return Math.abs((value as NumberValue).value);
        } catch (error) {
            return Infinity;
        }
    };

    // time processing

    interface TimeDependency {
        cellId: CellId;
        time: number;
    }

    interface TimeCell {
        cellId: CellId;
        dependencies: TimeDependency[];
    }

    const getTimeCells = (processedCells: ProcessedCell[]): TimeCell[] => {
        const timeCells: TimeCell[] = [];

        for (const { cellId, expression } of processedCells) {
            const dependencies = getCellDependencies(expression);

            const timeCellDependencies: TimeDependency[] = [];

            for (const dependency of dependencies) {
                const time = dependency.time
                    ? evaluateTimeExpression(dependency.time)
                    : 0;

                timeCellDependencies.push({ cellId: dependency.cellId, time });
            }

            timeCells.push({ cellId, dependencies: timeCellDependencies });
        }

        return timeCells;
    };

    // graph processing

    export interface GraphNode {
        cellId: CellId;
        time: number;
        children: GraphNode[];
    }

    export const buildDependencyGraph = (
        timeCells: TimeCell[],
    ): GraphNode[] => {
        // create a map for quick lookup of TimeCell by cellId
        const cellMap = new Map<CellId, TimeCell>();

        for (const timeCell of timeCells) {
            cellMap.set(timeCell.cellId, timeCell);
        }

        // find all cells that are dependencies (to identify root nodes)
        const dependencyCellIds = new Set<CellId>();
        for (const timeCell of timeCells) {
            for (const dep of timeCell.dependencies) {
                dependencyCellIds.add(dep.cellId);
            }
        }

        // find root nodes (cells that are not dependencies of any other cell)
        const rootCellIds = timeCells
            .map((tc) => tc.cellId)
            .filter((cellId) => !dependencyCellIds.has(cellId));

        // build graph nodes recursively
        const nodeCache = new Map<string, GraphNode>();

        const buildNode = (
            cellId: CellId,
            time?: number,
            visited = new Set<CellId>(),
        ): GraphNode => {
            // create a cache key that includes time to handle same cell with different times
            const cacheKey = `${cellId}:${time ?? "undefined"}`;

            // if we've already built this node, return it
            if (nodeCache.has(cacheKey)) {
                return nodeCache.get(cacheKey)!;
            }

            // prevent infinite recursion in case of circular dependencies
            if (visited.has(cellId)) {
                // return a node without children to break the cycle
                const node: GraphNode = {
                    cellId,
                    time: time ?? 0,
                    children: [],
                };
                nodeCache.set(cacheKey, node);
                return node;
            }

            visited.add(cellId);

            // fet the TimeCell for this cellId
            const timeCell = cellMap.get(cellId);

            // build children nodes from dependencies
            const children: GraphNode[] = [];
            if (timeCell) {
                for (const dep of timeCell.dependencies) {
                    const childNode = buildNode(dep.cellId, dep.time, visited);
                    children.push(childNode);
                }
            }

            visited.delete(cellId);

            // create the graph node
            const node: GraphNode = {
                cellId,
                time: time ?? 0,
                children,
            };

            nodeCache.set(cacheKey, node);
            return node;
        };

        // build graphs starting from root nodes
        const graphs: GraphNode[] = [];
        for (const rootCellId of rootCellIds) {
            const rootNode = buildNode(rootCellId);
            graphs.push(rootNode);
        }

        // handle orphaned nodes (cells that are dependencies but not roots)
        // these form separate disjoint graphs
        const visitedRoots = new Set<CellId>();
        for (const rootNode of graphs) {
            const visit = (node: GraphNode) => {
                visitedRoots.add(node.cellId);
                for (const child of node.children) {
                    visit(child);
                }
            };
            visit(rootNode);
        }

        for (const timeCell of timeCells) {
            if (!visitedRoots.has(timeCell.cellId)) {
                const orphanNode = buildNode(timeCell.cellId);
                graphs.push(orphanNode);
            }
        }

        return graphs;
    };

    // analyzer

    type TimeMap = Map<CellId, number>;

    const timeMap: TimeMap = new Map();

    export const getTimeMap = () => {
        return timeMap;
    };

    const traverse = (node: GraphNode, currentTime = 0): void => {
        const value = timeMap.get(node.cellId);

        if (value) {
            if (node.time + currentTime > value) {
                timeMap.set(node.cellId, node.time + currentTime);
            }
        } else {
            timeMap.set(node.cellId, node.time + currentTime);
        }

        for (const child of node.children) {
            traverse(child, node.time + currentTime);
        }
    };

    export const analyze = (
        cells: CellId[],
        step: number,
        cellAliases: Aliases,
        cellLambdas: Lambdas,
    ): void => {
        aliases = new Map(cellAliases);
        lambdas = new Map(cellLambdas);

        timeMap.clear();

        const processedCells = getProcessedCells(cells, step);
        const timeCells = getTimeCells(processedCells);
        const graphs = buildDependencyGraph(timeCells);

        for (const graph of graphs) {
            traverse(graph);
        }
    };
}
