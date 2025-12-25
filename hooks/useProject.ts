import {
    ProjectData,
    SpreadsheetConfigType,
    SpreadsheetDataType,
} from "@/screens/spreadsheet/spreadsheet.model";
import { useCallback } from "react";
import { useAliases } from "./useAliases";
import { useGraph } from "./useGraph";
import { useLambdas } from "./useLambdas";
import { useSimulation } from "./useSimulation";
import { useSpreadsheet } from "./useSpreadsheet";

export const useProject = () => {
    const spreadsheet = useSpreadsheet();
    const simulation = useSimulation();
    const aliases = useAliases();
    const lambdas = useLambdas();
    const graph = useGraph();

    const getData = useCallback((): ProjectData => {
        const config: SpreadsheetConfigType = {
            resetCondition: simulation.resetCondition,
            stopCondition: simulation.stopCondition,
            pinnedCell: graph.pinnedCell,
            aliases: Object.fromEntries(aliases.aliases),
            lambdas: Object.fromEntries(lambdas.lambdas),
            graphs: graph.graphCells,
        };

        const data: SpreadsheetDataType = spreadsheet.data;

        return { config, data };
    }, [
        simulation.resetCondition,
        simulation.stopCondition,
        graph.pinnedCell,
        aliases.aliases,
        lambdas.lambdas,
        graph.graphCells,
        spreadsheet.data,
    ]);

    return { getData };
};
