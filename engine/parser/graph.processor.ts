import { CellId } from "@/screens/spreadsheet/spreadsheet.model";

export interface Dependency {
    cellId: CellId;
    dependencies: CellId[];
}

export interface DependencyGraphNode {
    cellId: CellId;
    dependents: CellId[];
    dependencies: CellId[];
}

export interface DependencyGraph {
    nodes: Map<string, DependencyGraphNode>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace GraphProcessor {
    export const buildDependencyGraph = (
        items: Dependency[],
    ): DependencyGraph => {
        const graph: DependencyGraph = { nodes: new Map() };

        for (const { cellId, dependencies } of items) {
            if (!graph.nodes.has(cellId)) {
                graph.nodes.set(cellId, {
                    cellId,
                    dependents: [],
                    dependencies: [],
                });
            }

            const node = graph.nodes.get(cellId)!;
            node.dependencies = dependencies;

            for (const depCellId of dependencies) {
                if (!graph.nodes.has(depCellId)) {
                    graph.nodes.set(depCellId, {
                        cellId: depCellId,
                        dependents: [],
                        dependencies: [],
                    });
                }
                graph.nodes.get(depCellId)!.dependents.push(cellId);
            }
        }

        return graph;
    };

    export const topologicalSort = (graph: DependencyGraph): CellId[] => {
        const visited = new Set<string>();
        const sorted: CellId[] = [];

        function visit(nodeCellId: string, stack: Set<string>) {
            if (stack.has(nodeCellId)) {
                throw new Error(`Cycle detected at ${nodeCellId}`);
            }

            if (visited.has(nodeCellId)) return;

            stack.add(nodeCellId);
            const node = graph.nodes.get(nodeCellId)!;

            for (const depId of node.dependencies) {
                visit(depId, stack);
            }

            stack.delete(nodeCellId);
            visited.add(nodeCellId);
            sorted.push(node.cellId);
        }

        for (const key of graph.nodes.keys()) {
            visit(key, new Set());
        }

        return sorted;
    };
}
