import {
    NumberValue,
    Runtime,
    Timelapse,
    Value,
    ValueType,
} from "@/engine/runtime";
import { Datasets } from "@/hooks/useDatasets";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { Analyzer } from "./analyzer";
import {
    BinaryExpression,
    CallExpression,
    CellLiteral,
    CellRangeLiteral,
    Expression,
    NodeType,
    Parser,
    RelationalExpression,
    TimeReference,
    UnaryExpression,
} from "./parser";

class TopologyError extends Error {
    public cellId: CellId;

    constructor(message: string, cellId: CellId) {
        super(message);
        this.name = "TopologyError";
        this.cellId = cellId;
    }
}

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

        const parser = new Parser();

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

    const getSortedCells = (parsedCells: ParsedCell[], step: number) => {
        let cells: ParsedCell[] = [...parsedCells];

        let successCells: CellId[] = [];
        let errorCells: ErrorCell[] = [];

        let success = false;
        let iterations = 0;
        let maxIterations = 5;

        while (!success) {
            if (iterations >= maxIterations) break;

            const dependencyGraph = getDependencyGraph(cells, step);

            try {
                successCells = topologicalSort(dependencyGraph);
                success = true;
            } catch (error) {
                if (error instanceof TopologyError) {
                    errorCells.push({
                        cellId: error.cellId,
                        error: "Cycle detected in the dependency graph",
                    });

                    cells = cells.filter(
                        (cell) => cell.cellId !== error.cellId,
                    );
                    success = false;
                    iterations++;
                } else {
                    throw error;
                }
            }
        }

        if (iterations >= maxIterations) {
            return {
                sortedCells: [],
                errorCells: parsedCells.map((cell) => ({
                    cellId: cell.cellId,
                    error: "Max topological sort iterations reached",
                })),
            };
        }

        const lookupMap = new Map(parsedCells.map((c) => [c.cellId, c]));

        const sortedCells = successCells
            .map((cellId) => lookupMap.get(cellId))
            .filter((cell) => cell !== undefined);

        return { sortedCells, errorCells };
    };

    // references

    interface CellTimeReference {
        cellId: CellId;
        expression: Expression;
        time?: TimeReference;
    }

    type ReferenceMap = Map<CellId, CellTimeReference[]>;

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

    export enum CellState {
        Constant = "Constant",
        Stateless = "Stateless",
        Stateful = "Stateful",
    }

    type StateMap = Map<CellId, CellState>;

    const getCellStateMap = (cells: ParsedCell[], step: number) => {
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

    type PrevMap = Map<CellId, number>;

    const getCellPrevMap = (cells: ParsedCell[]) => {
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

    // evaluation

    let spreadsheetCells: ParsedCell[] = [];
    let stateMap: StateMap = new Map();
    let prevMap: PrevMap = new Map();

    export const getStateMap = () => {
        return stateMap;
    };

    interface ProcessProps {
        cells: CellId[];
        timelapse: Timelapse;
        step: number;
        datasets: Datasets;
        powerMode: boolean;
        keyPress?: string;
        keyHold?: string;
    }

    export const process = ({
        cells,
        timelapse,
        step,
        datasets,
        powerMode,
        keyPress,
        keyHold,
    }: ProcessProps) => {
        if (step === 0) {
            timelapse.clear();
            errorCells = [];
            spreadsheetCells = [];
            stateMap = new Map();
            prevMap = new Map();
        }

        // parse and sort only in first and second step (default and primary formulas)
        if (step === 0 || step === 1) {
            const parsedCells = getParsedCells(cells);

            const sortedCells = getSortedCells(parsedCells, step);
            spreadsheetCells = [...sortedCells.sortedCells];
            errorCells = [...sortedCells.errorCells];

            stateMap = getCellStateMap(spreadsheetCells, step);
            prevMap = powerMode ? getCellPrevMap(spreadsheetCells) : new Map();

            Analyzer.analyze(cells, step);
        }

        const runtime = new Runtime(datasets);

        for (const cell of spreadsheetCells) {
            const state = stateMap.get(cell.cellId);
            const previous =
                timelapse.get(cell.cellId) ?? new Map<number, Value>();
            const expression =
                step === 0
                    ? (cell.default ?? cell.primary).expression
                    : cell.primary.expression;

            switch (state) {
                case CellState.Constant: {
                    if (step !== 0 && step !== 1) break;

                    try {
                        const value = runtime.run(
                            expression,
                            step,
                            timelapse,
                            keyPress,
                            keyHold,
                        );
                        previous.set(step, value);
                        timelapse.set(cell.cellId, previous);
                    } catch (error) {
                        if (error instanceof Error) {
                            errorCells.push({
                                cellId: cell.cellId,
                                error: error.message,
                            });
                        } else {
                            errorCells.push({
                                cellId: cell.cellId,
                                error: "Unknown error",
                            });
                        }

                        break;
                    }

                    break;
                }
                case CellState.Stateless: {
                    try {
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
                    } catch (error) {
                        if (error instanceof Error) {
                            errorCells.push({
                                cellId: cell.cellId,
                                error: error.message,
                            });
                        } else {
                            errorCells.push({
                                cellId: cell.cellId,
                                error: "Unknown error",
                            });
                        }

                        break;
                    }

                    break;
                }
                case CellState.Stateful: {
                    try {
                        const value = runtime.run(
                            expression,
                            step,
                            timelapse,
                            keyPress,
                            keyHold,
                        );

                        previous.set(step, value);

                        if (powerMode && step > prevMap.get(cell.cellId)!) {
                            previous.delete(
                                step - prevMap.get(cell.cellId)! - 1,
                            );
                        }

                        timelapse.set(cell.cellId, previous);
                    } catch (error) {
                        if (error instanceof Error) {
                            errorCells.push({
                                cellId: cell.cellId,
                                error: error.message,
                            });
                        } else {
                            errorCells.push({
                                cellId: cell.cellId,
                                error: "Unknown error",
                            });
                        }

                        break;
                    }

                    break;
                }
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
