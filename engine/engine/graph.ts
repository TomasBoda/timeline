import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { Expression } from "../parser";
import { Value } from "../runtime";

export type CellType = "constant" | "stateful";

export type GraphKey = CellId;

export type GraphNodeDependencies = Set<CellId>;

export interface GraphNode {
    cellId: CellId;
    type: CellType;

    values: Value[];

    defaultExpression?: Expression;
    primaryExpression?: Expression;

    parserError?: string;

    currDependencies: GraphNodeDependencies;
    prevDependencies: GraphNodeDependencies;

    currDependents: GraphNodeDependencies;
    prevDependents: GraphNodeDependencies;

    dirty: boolean;
}

export class Graph {
    private graph: Map<GraphKey, GraphNode> = new Map();

    // all cells in the graph
    private graphCells: CellId[] = [];
    // cells that are part of a cycle
    private cycleCells: CellId[] = [];
    // cells that are not part of a cycle
    private normalCells: CellId[] = [];

    public get(key: GraphKey) {
        return this.graph.get(key);
    }

    public add(key: GraphKey, node: GraphNode) {
        this.graph.set(key, node);
        this.updateGraphCells();
    }

    public remove(key: GraphKey) {
        this.graph.delete(key);
        this.updateGraphCells();
    }

    public getGraph() {
        return this.graph;
    }

    public getGraphCells() {
        return this.graphCells;
    }

    public getCycleCells() {
        return this.cycleCells;
    }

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

export const GRAPH = new Graph();
