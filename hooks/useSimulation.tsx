"use client";

import { Model } from "@/api/model";
import { createContext, ReactNode, useContext, useState } from "react";

type SimulationContextType = {
    powerMode: boolean;
    setPowerMode: (powerMode: boolean) => void;
    resetCondition?: string;
    setResetCondition: (resetCondition?: string | undefined) => void;
    stopCondition?: string;
    setStopCondition: (stopCondition?: string | undefined) => void;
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
    const [powerMode, setPowerMode] = useState<boolean>(false);

    const [resetCondition, setResetCondition] = useState<string | undefined>(
        project?.data?.config?.resetCondition,
    );
    const [stopCondition, setStopCondition] = useState<string | undefined>(
        project?.data?.config?.stopCondition,
    );

    const values = {
        powerMode,
        setPowerMode,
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
