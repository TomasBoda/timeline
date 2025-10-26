"use client";

import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from "react";
import { useSpreadsheet } from "./useSpreadsheet";
import { useStepper } from "./useStepper";
import { useTimelapse } from "./useTimelapse";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { Processor } from "@/engine/processor";

type EngineContextType = {
    reevaluate: () => void;
    evaluate: (step: number) => void;
};

const EngineContext = createContext<EngineContextType | undefined>(undefined);

export const EngineProvider = ({ children }: { children: ReactNode }) => {
    const spreadsheet = useSpreadsheet();
    const stepper = useStepper();
    const timelapse = useTimelapse();

    const reevaluate = () => {
        const cells = Object.keys(spreadsheet.data) as CellId[];

        const newTimelapse = Processor.process(
            cells,
            new Map(),
            0,
            stepper.steps,
        );

        timelapse.setTimelapse(newTimelapse);
        stepper.setStep(0);
    };

    const evaluate = (step: number) => {
        const cells = Object.keys(spreadsheet.data) as CellId[];

        const newTimelapse = Processor.process(
            cells,
            timelapse.timelapse,
            step,
            stepper.steps,
        );

        timelapse.setTimelapse(newTimelapse);
    };

    const values = { reevaluate, evaluate };

    return (
        <EngineContext.Provider value={values}>
            {children}
        </EngineContext.Provider>
    );
};

export const useEngine = () => {
    const context = useContext(EngineContext);

    if (!context) {
        throw new Error("useEngine must be used within a EngineContext");
    }

    return context;
};
