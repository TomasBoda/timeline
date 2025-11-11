"use client";

import { createContext, ReactNode, useContext, useState } from "react";

type SimulationContextType = {
    resetCondition: string;
    setResetCondition: (resetCondition: string) => void;
};

const SimulationContext = createContext<SimulationContextType | undefined>(
    undefined,
);

export const SimulationProvider = ({ children }: { children: ReactNode }) => {
    const [resetCondition, setResetCondition] = useState<string>();

    const values = {
        resetCondition,
        setResetCondition,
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
