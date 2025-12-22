import { Aliases } from "@/hooks/useAliases";
import { Lambdas } from "@/hooks/useLambdas";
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
} from "../parser";
import { NumberValue, Runtime, ValueType } from "../runtime";
import { TopologyError } from "./errors";
import {
    CellState,
    CellTimeReference,
    DependencyGraph,
    ErrorCell,
    ParsedCell,
    PrevMap,
    ReferenceMap,
    StateMap,
} from "./types";

export namespace EngineUtils {
    interface GetParsedCellsProps {
        cells: CellId[];
        aliases: Aliases;
        lambdas: Lambdas;
        errorCells: ErrorCell[];
    }

    export const getParsedCells = ({
        cells,
        aliases,
        lambdas,
        errorCells,
    }: GetParsedCellsProps): ParsedCell[] => {
        const parsedCells: ParsedCell[] = [];

        const parser = new Parser(aliases, lambdas);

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
                if (error instanceof Error) {
                    errorCells.push({ cellId, error: error.message });
                } else {
                    errorCells.push({ cellId, error: "Unknown error" });
                }
                continue;
            }

            // skip parsing default formula if it is not present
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
                if (error instanceof Error) {
                    errorCells.push({ cellId, error: error.message });
                } else {
                    errorCells.push({ cellId, error: "Unknown error" });
                }
                continue;
            }

            parsedCells.push(parsedCell);
        }

        return parsedCells;
    };

    interface GetDependencyGraphProps {
        parsedCells: ParsedCell[];
        step: number;
        errorCells: ErrorCell[];
    }

    const getDependencyGraph = ({
        parsedCells,
        step,
        errorCells,
    }: GetDependencyGraphProps): DependencyGraph => {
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
                throw new TopologyError(`Cycle detected in ${node}`, node);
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

    interface GetSortedCellsProps {
        parsedCells: ParsedCell[];
        step: number;
        errorCells: ErrorCell[];
    }

    export const getSortedCells = ({
        parsedCells,
        step,
        errorCells,
    }: GetSortedCellsProps): ParsedCell[] => {
        let cells: ParsedCell[] = [...parsedCells];

        let successCells: CellId[] = [];

        let iterations = 0;
        // maximum number of iterations for topological sorting
        let maxIterations = 5;

        while (iterations < maxIterations) {
            const dependencyGraph = getDependencyGraph({
                parsedCells: cells,
                step,
                errorCells,
            });

            try {
                successCells = topologicalSort(dependencyGraph);
                break;
            } catch (error) {
                if (error instanceof TopologyError) {
                    errorCells.push({
                        cellId: error.cellId,
                        error: "Cycle detected in the dependency graph",
                    });

                    // if topology error is detected, remove the conflicting cell from the cells array and repeat
                    cells = cells.filter(
                        (cell) => cell.cellId !== error.cellId,
                    );
                    iterations++;
                } else {
                    throw error;
                }
            }
        }

        if (iterations >= maxIterations) {
            return [];
        }

        const lookupMap = new Map(
            parsedCells.map((cell) => [cell.cellId, cell]),
        );

        const sortedCells = successCells
            .map((cellId) => lookupMap.get(cellId))
            .filter((cell) => cell !== undefined);

        return sortedCells;
    };

    const getTimeReferences = (expression: Expression) => {
        const queue: Expression[] = [expression];
        const references: CellTimeReference[] = [];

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
                    references.push({
                        cellId: cellLiteral.value.id,
                        expression: cellLiteral,
                        time: cellLiteral.time,
                    });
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
                            references.push({
                                cellId,
                                expression: cellRangeLiteral,
                                time: cellRangeLiteral.time,
                            });
                        }
                    }

                    break;
                }
            }
        }

        return references;
    };

    const getCellReferenceMap = (cells: ParsedCell[], step?: number) => {
        const referenceMap: ReferenceMap = new Map();

        for (const cell of cells) {
            const { cellId } = cell;

            const expression =
                step === 0
                    ? (cell.default?.expression ?? cell.primary.expression)
                    : cell.primary.expression;

            const primaryReferences = getTimeReferences(expression);
            const defaultReferences = cell.default
                ? getTimeReferences(expression)
                : [];
            const references = [...primaryReferences, ...defaultReferences];

            for (const reference of references) {
                const previous = referenceMap.get(reference.cellId) ?? [];
                previous.push({
                    cellId,
                    expression: reference.expression,
                    time: reference.time,
                });
                referenceMap.set(reference.cellId, previous);
            }

            if (!referenceMap.has(cellId)) {
                referenceMap.set(cellId, []);
            }
        }

        return referenceMap;
    };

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

    const isCellConstant = (expression: Expression) => {
        const flatAST = getFlatAST(expression);
        const constantNodeTypes = [
            NodeType.BinaryExpression,
            NodeType.UnaryExpression,
            NodeType.RelationalExpression,
            NodeType.NumericLiteral,
            NodeType.BooleanLiteral,
            NodeType.StringLiteral,
        ];

        const isConstant = flatAST.every((node) =>
            constantNodeTypes.includes(node.type),
        );

        return isConstant;
    };

    export const getCellStateMap = (cells: ParsedCell[], step: number) => {
        const referenceMap = getCellReferenceMap(cells, step);
        const stateMap: StateMap = new Map();

        for (const [cellId, references] of referenceMap.entries()) {
            const hasTimeReferences = references.some(
                (reference) => !!reference.time,
            );

            const cell = cells.find((cell) => cell.cellId === cellId);
            const expression =
                step === 0
                    ? (cell?.default?.expression ?? cell?.primary.expression)
                    : cell?.primary.expression;

            if (expression && isCellConstant(expression)) {
                stateMap.set(cellId, CellState.Constant);
                continue;
            }

            stateMap.set(
                cellId,
                hasTimeReferences ? CellState.Stateful : CellState.Stateless,
            );
        }

        return stateMap;
    };

    export const getCellPrevMap = (cells: ParsedCell[]) => {
        const referenceMap = getCellReferenceMap(cells);
        const prevMap: PrevMap = new Map();

        const runtime = new Runtime();

        for (const [cellId, references] of referenceMap.entries()) {
            let prevs = [];

            for (const reference of references) {
                if (!reference.time) continue;
                const time = reference.time.end ?? reference.time.start;
                if (!time) continue;

                if (!isCellConstant(time)) {
                    prevs.push(Infinity);
                    break;
                }

                try {
                    const value = runtime.run(time, 0, new Map());
                    if (value.type !== ValueType.Number) {
                        prevs.push(Infinity);
                        break;
                    }

                    const numberValue = value as NumberValue;
                    prevs.push(numberValue.value);
                } catch (error) {
                    prevs.push(Infinity);
                    break;
                }
            }

            prevs = prevs.map((prev) => Math.abs(prev));
            prevs = prevs.length === 0 ? [0] : prevs;
            const maxPrev = Math.max(...prevs);

            prevMap.set(cellId, maxPrev);
        }

        return prevMap;
    };
}
