"use client";

import { Timelapse } from "@/engine/runtime/runtime.model";
import { createContext, ReactNode, useContext, useState } from "react";

type TimelapseContextType = {
    timelapse: Timelapse;
    setTimelapse: (timelapse: Timelapse) => void;
};

const TimelapseContext = createContext<TimelapseContextType | undefined>(
    undefined,
);

export const TimelapseProvider = ({ children }: { children: ReactNode }) => {
    const [timelapse, setTimelapse] = useState<Timelapse>(new Map());

    const values = { timelapse, setTimelapse };

    return (
        <TimelapseContext.Provider value={values}>
            {children}
        </TimelapseContext.Provider>
    );
};

export const useTimelapse = () => {
    const context = useContext(TimelapseContext);

    if (!context) {
        throw new Error("useTimelapse must be used within a TimelapseContext");
    }

    return context;
};
