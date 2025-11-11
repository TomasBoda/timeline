"use client";

import { Model } from "@/api/model";
import { SpreadsheetProjectType } from "@/screens/spreadsheet/spreadsheet.model";
import { createContext, ReactNode, useContext, useState } from "react";

type SimulationContextType = {
    resetCondition: string;
    setResetCondition: (resetCondition: string) => void;
    stopCondition: string;
    setStopCondition: (stopCondition: string) => void;
};

const SimulationContext = createContext<SimulationContextType | undefined>(
    undefined,
);

interface SimulationProviderProps {
    project?: Model.Project;
    children: ReactNode;
}

export const SimulationProvider = ({
    project,
    children,
}: SimulationProviderProps) => {
    const data = project?.data as SpreadsheetProjectType;

    const [resetCondition, setResetCondition] = useState<string>(
        data?.config?.resetCondition ?? "",
    );
    const [stopCondition, setStopCondition] = useState<string>(
        data?.config?.stopCondition ?? "",
    );

    const values = {
        resetCondition,
        setResetCondition,
        stopCondition,
        setStopCondition,
    };

    return (
        <SimulationContext.Provider value={values}>
            {children}
        </SimulationContext.Provider>
    );
};

export const useSimulation = () => {
    const context = useContext(SimulationContext);

    if (!context) {
        throw new Error(
            "useSimulation must be used within a SimulationContext",
        );
    }

    return context;
};
