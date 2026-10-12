import {
    ProjectData,
    SpreadsheetConfigType,
    SpreadsheetDataType,
} from "@/core/types";
import { useCallback } from "react";
import { useSpreadsheet } from "../engine/useSpreadsheet";
import { useStepper } from "../engine/useStepper";
import { useAliases } from "./useAliases";
import { useGraph } from "./useGraph";
import { useLambdas } from "./useLambdas";
import { useSimulation } from "./useSimulation";

/** Hook that manages the project data generation */
export const useProject = () => {
    const spreadsheet = useSpreadsheet();
    const simulation = useSimulation();
    const aliases = useAliases();
    const lambdas = useLambdas();
    const graph = useGraph();
    const stepper = useStepper();

    /** Generates the project data (for storing to the database) */
    const getData = useCallback((): ProjectData => {
        const config: SpreadsheetConfigType = {
            sheets: spreadsheet.sheets,
            resetCondition: simulation.resetCondition,
            stopCondition: simulation.stopCondition,
            pinnedCell: graph.pinnedCell,
            aliases: Object.fromEntries(aliases.aliases),
            lambdas: Object.fromEntries(lambdas.lambdas),
            graphs: graph.graphCells,
            speed: stepper.speed,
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
        spreadsheet.sheets,
        stepper.speed,
    ]);

    return { getData };
};
