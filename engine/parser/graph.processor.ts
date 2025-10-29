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

export type DependencyGraph = Map<string, DependencyGraphNode>;

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace GraphProcessor {
    export const buildDependencyGraph = (
        items: Dependency[],
    ): DependencyGraph => {
        const graph: DependencyGraph = new Map();

        for (const { cellId, dependencies } of items) {
            if (!graph.has(cellId)) {
                graph.set(cellId, {
                    cellId,
                    dependents: [],
                    dependencies: [],
                });
            }

            const node = graph.get(cellId)!;
            node.dependencies = dependencies;

            for (const depCellId of dependencies) {
                if (!graph.has(depCellId)) {
                    graph.set(depCellId, {
                        cellId: depCellId,
                        dependents: [],
                        dependencies: [],
                    });
                }
                graph.get(depCellId)!.dependents.push(cellId);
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
            const node = graph.get(nodeCellId)!;

            for (const depId of node.dependencies) {
                visit(depId, stack);
            }

            stack.delete(nodeCellId);
            visited.add(nodeCellId);
            sorted.push(node.cellId);
        }

        for (const key of graph.keys()) {
            visit(key, new Set());
        }

        return sorted;
    };
}
