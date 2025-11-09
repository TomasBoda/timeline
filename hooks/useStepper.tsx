"use client";

import { createContext, ReactNode, useContext, useState } from "react";

type StepperContextType = {
    step: number;
    prev: () => void;
    next: () => void;
    setStep: (step: number) => void;
};

const StepperContext = createContext<StepperContextType | undefined>(undefined);

export const StepperProvider = ({ children }: { children: ReactNode }) => {
    const [step, setStep] = useState<number>(0);

    const prev = () => {
        setStep((prev) => Math.max(prev - 1, 0));
    };

    const next = () => {
        setStep((prev) => prev + 1);
    };

    const values = { step, prev, next, setStep };

    return (
        <StepperContext.Provider value={values}>
            {children}
        </StepperContext.Provider>
    );
};

export const useStepper = () => {
    const context = useContext(StepperContext);

    if (!context) {
        throw new Error("useStepper must be used within a StepperContext");
    }

    return context;
};
