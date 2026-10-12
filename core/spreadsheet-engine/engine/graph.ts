import { SheetCellId as CellId } from "@/core/types";
import { Expression } from "../parser";
import { Value } from "../runtime";

/** Type representing a cell type */
export type CellType = "constant" | "stateful";

/** Type representing a graph node key */
export type GraphKey = CellId;

/** Type representing dependencies of a graph node */
export type GraphNodeDependencies = Set<CellId>;

/** Type representing a dependency graph node */
export interface GraphNode {
    /** Sheet-qualified ID of the graph node cell (e.g. Sheet 1!A1, Sheet 1!B2, etc.) */
    cellId: CellId;
    /** Type of the graph node cell (e.g. constant, stateful)  */
    type: CellType;
    /** Evaluated runtime values */
    values: Value[];
    /** Parsed default expression */
    defaultExpression?: Expression;
    /** Parsed primary expression */
    primaryExpression?: Expression;
    /** Error message from the parser */
    parserError?: string;
    /** Dependencies of this graph node without time references */
    currDependencies: GraphNodeDependencies;
    /** Dependencies of this graph node with time references */
    prevDependencies: GraphNodeDependencies;
    /** Dependents of this graph node without time references */
    currDependents: GraphNodeDependencies;
    /** Dependents of this graph node with time references */
    prevDependents: GraphNodeDependencies;
    /** Whether the graph node is dirty (needs to be evaluated in the next pass)  */
    dirty: boolean;
}

/** Class representing a spreadsheet dependency graph */
export class Graph {
    private graph: Map<GraphKey, GraphNode> = new Map();

    /** all cells in the graph */
    private graphCells: CellId[] = [];
    /** cells that are part of a cycle */
    private cycleCells: CellId[] = [];
    /** cells that are not part of a cycle */
    private normalCells: CellId[] = [];

    /**
     * Retrieves a graph node based on the given key
     * @param key key of the graph node
     * @returns graph node
     */
    public get(key: GraphKey) {
        return this.graph.get(key);
    }

    /**
     * Adds a graph node to the graph
     * @param key key of the graph node
     * @param node graph node
     */
    public add(key: GraphKey, node: GraphNode) {
        this.graph.set(key, node);
        this.updateGraphCells();
    }

    /**
     * Removes a graph node from the graph based on the given key
     * @param key key of the graph node
     */
    public remove(key: GraphKey) {
        this.graph.delete(key);
        this.updateGraphCells();
    }

    /**
     * Removes all graph nodes from the graph
     */
    public clear() {
        this.graph.clear();
        this.updateGraphCells();
    }

    /**
     * Retrieves the internal graph object
     * @returns graph object
     */
    public getGraph() {
        return this.graph;
    }

    /**
     * Retrieves cell IDs of all nodes in the graph
     * @returns cell IDs of the graph nodes
     */
    public getGraphCells() {
        return this.graphCells;
    }

    /**
     * Retrieves cell IDs of all nodes in the graph that are part of a topological cycle
     * @returns cell IDs of the graph nodes in the topological cycle
     */
    public getCycleCells() {
        return this.cycleCells;
    }

    /**
     * Retrieves cell IDs of all nodes in the graph that are not part of a topological cycle
     * @returns cell IDs of the graph nodes not in the topological cycle
     */
    public getNormalCells() {
        return this.normalCells;
    }

    private updateGraphCells() {
        this.graphCells = this.graph.keys().toArray();
        this.cycleCells = this.getDependencyCyclePath();
        this.normalCells = this.graphCells.filter(
            (cellId) => !this.cycleCells.includes(cellId),
        );
    }

    private getDependencyCyclePath(): CellId[] {
        const visited = new Set<CellId>();

        for (const [nodeCellId] of this.graph) {
            if (visited.has(nodeCellId)) continue;

            const stack: CellId[] = [];
            const stackSet = new Set<CellId>();

            const visit = (cellId: CellId): CellId[] => {
                const node = this.graph.get(cellId);
                if (!node) return [];

                visited.add(cellId);
                stack.push(cellId);
                stackSet.add(cellId);

                const deps = new Set(node.currDependencies);

                for (const dep of deps) {
                    if (!this.graph.get(dep)) continue;

                    if (stackSet.has(dep)) {
                        const startIndex = stack.indexOf(dep);
                        return [...stack.slice(startIndex), dep];
                    }

                    const result = visit(dep);
                    if (result) return result;
                }

                stack.pop();
                stackSet.delete(cellId);

                return [];
            };

            const result = visit(nodeCellId);
            if (result) return result;
        }

        return [];
    }
}

/** Global spreadsheet dependency graph object */
export const GRAPH = new Graph();
