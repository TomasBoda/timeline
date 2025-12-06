"use client";

import { Model } from "@/api/model";
import { createContext, ReactNode, useContext } from "react";

export type Datasets = Map<string, any[]>;

type DatasetsContextType = {
    datasets: Datasets;
};

const DatasetsContext = createContext<DatasetsContextType | undefined>(
    undefined,
);

interface GraphProviderProps {
    datasets?: Model.Dataset[];
    children: ReactNode;
}

export const DatasetsProvider = ({
    children,
    ...props
}: GraphProviderProps) => {
    const datasets: Datasets = new Map();

    if (props.datasets) {
        props.datasets.forEach((dataset) => {
            datasets.set(dataset.key, dataset.data);
        });
    }

    const values = { datasets };

    return (
        <DatasetsContext.Provider value={values}>
            {children}
        </DatasetsContext.Provider>
    );
};

export const useDatasets = () => {
    const context = useContext(DatasetsContext);

    if (!context) {
        throw new Error("useDatasets must be used within a DatasetsContext");
    }

    return context;
};
