"use client";

import { DEFAULT_SPEED } from "@/core/constants";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useMemo,
    useRef,
    useState,
} from "react";

type StepperContextType = {
    step: number;
    prev: () => void;
    next: () => void;
    setStep: (step: number) => void;
    isPlaying: boolean;
    play: () => void;
    pause: () => void;
    stop: () => void;
    speed: number;
    setSpeed: (speed: number) => void;
};

const StepperContext = createContext<StepperContextType | undefined>(undefined);

interface StepperProviderProps {
    defaultSpeed?: number;
    children: ReactNode;
}

export const StepperProvider = ({
    defaultSpeed,
    children,
}: StepperProviderProps) => {
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const [step, setStep] = useState<number>(0);
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const [speed, setSpeed] = useState<number>(defaultSpeed ?? DEFAULT_SPEED);

    /** Goes to the previous time step */
    const prev = useCallback(() => {
        setStep((prev) => Math.max(prev - 1, 0));
    }, []);

    /** Goes to the next time step */
    const next = useCallback(() => {
        setStep((prev) => prev + 1);
    }, []);

    /** Plays the simulation automatically */
    const play = () => {
        if (intervalRef.current) return;
        setIsPlaying(true);

        intervalRef.current = setInterval(() => {
            next();
        }, speed);
    };

    /** Pauses the simulation if it is being played */
    const pause = () => {
        if (!intervalRef.current) return;
        setIsPlaying(false);

        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    /** Stops the simulation if it is being played and resets the time step to 0 */
    const stop = () => {
        setIsPlaying(false);

        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;

            setStep(0);
        }
    };

    const context = useMemo(() => {
        return {
            step,
            prev,
            next,
            setStep,
            isPlaying,
            play,
            pause,
            stop,
            speed,
            setSpeed,
        };
    }, [
        step,
        prev,
        next,
        setStep,
        isPlaying,
        play,
        pause,
        stop,
        speed,
        setSpeed,
    ]);

    return (
        <StepperContext.Provider value={context}>
            {children}
        </StepperContext.Provider>
    );
};

/** Hook that manages the time progression of the simulation */
export const useStepper = () => {
    const context = useContext(StepperContext);

    if (!context) {
        throw new Error("useStepper must be used within a StepperContext");
    }

    return context;
};
