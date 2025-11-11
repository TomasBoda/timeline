"use client";

import { createContext, ReactNode, useContext, useRef, useState } from "react";

type StepperContextType = {
    step: number;
    prev: () => void;
    next: () => void;
    setStep: (step: number) => void;
    isPlaying: boolean;
    play: () => void;
    pause: () => void;
    stop: () => void;
};

const StepperContext = createContext<StepperContextType | undefined>(undefined);

export const StepperProvider = ({ children }: { children: ReactNode }) => {
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const [step, setStep] = useState<number>(0);
    const [isPlaying, setIsPlaying] = useState<boolean>(false);

    const prev = () => {
        setStep((prev) => Math.max(prev - 1, 0));
    };

    const next = () => {
        setStep((prev) => prev + 1);
    };

    const play = () => {
        if (intervalRef.current) return;
        setIsPlaying(true);

        intervalRef.current = setInterval(() => {
            next();
        }, 25);
    };

    const pause = () => {
        if (!intervalRef.current) return;
        setIsPlaying(false);

        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    const stop = () => {
        setIsPlaying(false);

        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;

            setStep(0);
        }
    };

    const values = { step, prev, next, setStep, isPlaying, play, pause, stop };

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
