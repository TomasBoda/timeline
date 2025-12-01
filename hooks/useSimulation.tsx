"use client";

import { Model } from "@/api/model";
import { createContext, ReactNode, useContext, useState } from "react";

type SimulationContextType = {
    resetCondition?: string;
    setResetCondition: (resetCondition?: string | undefined) => void;
    stopCondition?: string;
    setStopCondition: (stopCondition?: string | undefined) => void;
    powerMode: boolean;
    setPowerMode: (powerMode: boolean) => void;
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
    const [resetCondition, setResetCondition] = useState<string>(
        project?.data?.config?.resetCondition,
    );
    const [stopCondition, setStopCondition] = useState<string>(
        project?.data?.config?.stopCondition,
    );

    const [powerMode, setPowerMode] = useState<boolean>(false);

    const values = {
        resetCondition,
        setResetCondition,
        stopCondition,
        setStopCondition,
        powerMode,
        setPowerMode,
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
