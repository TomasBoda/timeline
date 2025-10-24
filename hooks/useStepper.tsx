"use client";

import {
    createContext,
    ReactNode,
    RefObject,
    useContext,
    useRef,
    useState,
} from "react";

type StepperContextType = {
    step: number;
    steps: number;
    prev: () => void;
    next: () => void;
    setStep: (step: number) => void;
    setSteps: (steps: number) => void;
};

const StepperContext = createContext<StepperContextType | undefined>(undefined);

export const StepperProvider = ({ children }: { children: ReactNode }) => {
    const [step, setStep] = useState<number>(0);
    const [steps, setSteps] = useState<number>(100);

    const prev = () => {
        setStep((prev) => Math.max(prev - 1, 0));
    };

    const next = () => {
        setStep((prev) => Math.min(prev + 1, steps - 1));
    };

    const values = { step, steps, prev, next, setStep, setSteps };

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
