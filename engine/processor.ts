import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { ParsedFormula, Parser, ParserResult, GraphProcessor } from "./parser";
import { Timelapse, Value, ValueType } from "./runtime/runtime.model";
import { Runtime } from "./runtime/runtime.processor";

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Processor {
    let sortedCells: CellId[] = [];

    const getParserResult = (cells: CellId[]) => {
        return cells.map((cellId) => new Parser().parse(cellId));
    };

    const getExpressions = (result: ParserResult[], step: number) => {
        if (step === 0) {
            return result
                .filter((item) => !!item.default || !!item.primary)
                .map((item) => item.default ?? item.primary)
                .filter((item) => !("error" in item)) as ParsedFormula[];
        }

        return result
            .filter((item) => !!item.primary)
            .map((item) => item.primary)
            .filter((item) => !("error" in item)) as ParsedFormula[];
    };

    export const process = (
        cells: CellId[],
        timelapse: Timelapse,
        step: number,
        steps: number,
    ) => {
        const parserResult = getParserResult(cells);
        const parsedItems = getExpressions(parserResult, step);
        const dependencyItems = parsedItems.map((item: ParsedFormula) => ({
            cellId: item.cellId,
            dependencies: item.dependencies,
        }));

        if (step === 0) {
            const dependencyGraph =
                GraphProcessor.buildDependencyGraph(dependencyItems);
            GraphProcessor.buildDependencyGraph(dependencyItems);
            const newSortedCells =
                GraphProcessor.topologicalSort(dependencyGraph);
            sortedCells = newSortedCells;
        }

        const expressions = sortedCells.map((cellId) =>
            parsedItems.find((item) => item.cellId === cellId),
        );

        const runtime = new Runtime();

        for (const item of expressions) {
            if (!item?.cellId) continue;

            if (step < timelapse.get(item.cellId)?.length) continue;

            let value: Value;

            try {
                value = runtime.run(
                    item.cellId,
                    item.expression,
                    timelapse,
                    step,
                    steps,
                );
            } catch (error) {
                value = {
                    type: ValueType.Error,
                    value: error.message,
                };
            }

            const previous = timelapse.get(item.cellId) || [];
            timelapse.set(item.cellId, [...previous, value]);
        }

        return new Map(timelapse);
    };
}
