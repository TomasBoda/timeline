"use client";

import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { createContext, ReactNode, useContext, useState } from "react";

type GraphContextType = {
    pinnedCell?: CellId;
    setPinnedCell: (pinnedCell?: CellId | undefined) => void;
};

const GraphContext = createContext<GraphContextType | undefined>(undefined);

interface GraphProviderProps {
    defaultPinnedCell?: CellId;
    children: ReactNode;
}

export const GraphProvider = ({
    defaultPinnedCell,
    children,
}: GraphProviderProps) => {
    const [pinnedCell, setPinnedCell] = useState<CellId | undefined>(
        defaultPinnedCell,
    );

    const values = {
        pinnedCell,
        setPinnedCell,
    };

    return (
        <GraphContext.Provider value={values}>{children}</GraphContext.Provider>
    );
};

export const useGraph = () => {
    const context = useContext(GraphContext);

    if (!context) {
        throw new Error("useGraph must be used within a GraphContext");
    }

    return context;
};
