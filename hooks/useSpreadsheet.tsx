"use client";

import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import {
    Cell,
    CellId,
    SpreadsheetDataType,
} from "@/screens/spreadsheet/spreadsheet.model";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

type SpreadsheetContextType = {
    data: SpreadsheetDataType;
};

const SpreadsheetContext = createContext<SpreadsheetContextType | undefined>(
    undefined,
);

export const SpreadsheetProvider = ({ children }: { children: ReactNode }) => {
    const [data, setData] = useState<SpreadsheetDataType>({});

    useEffect(() => {
        const subscription = SpreadsheetData.observable().subscribe((data) =>
            setData({ ...data }),
        );

        return () => subscription.unsubscribe();
    }, []);

    const values = { data };

    return (
        <SpreadsheetContext.Provider value={values}>
            {children}
        </SpreadsheetContext.Provider>
    );
};

export const useSpreadsheet = () => {
    const context = useContext(SpreadsheetContext);

    if (!context) {
        throw new Error(
            "useSpreadsheet must be used within a SpreadsheetContext",
        );
    }

    return context;
};
