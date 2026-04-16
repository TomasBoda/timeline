"use client";

import { createContext, ReactNode, RefObject, useContext, useRef } from "react";

type ContainerRefContextType = {
    containerRef: RefObject<HTMLDivElement | null>;
    spreadsheetRef: RefObject<HTMLDivElement | null>;
};

const ContainerRefContext = createContext<ContainerRefContextType | undefined>(
    undefined,
);

export const ContainerRefProvider = ({ children }: { children: ReactNode }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const spreadsheetRef = useRef<HTMLDivElement>(null);

    const values = { containerRef, spreadsheetRef };

    return (
        <ContainerRefContext.Provider value={values}>
            {children}
        </ContainerRefContext.Provider>
    );
};

export const useContainerRef = () => {
    const context = useContext(ContainerRefContext);

    if (!context) {
        throw new Error(
            "useContainerRef must be used within a ContainerRefContext",
        );
    }

    return context;
};
