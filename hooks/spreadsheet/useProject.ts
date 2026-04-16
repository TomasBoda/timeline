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
import { useSpreadsheet } from "../engine/useSpreadsheet";
import { useStepper } from "../engine/useStepper";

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
        stepper.speed,
    ]);

    return { getData };
};
