"use client";

import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { SpreadsheetDataType } from "@/screens/spreadsheet/spreadsheet.model";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

type SpreadsheetContextType = {
    data: SpreadsheetDataType;
    initialized: boolean;
};

const SpreadsheetContext = createContext<SpreadsheetContextType | undefined>(
    undefined,
);

/**
 * context provider that listens to spreadsheet data changes
 * and emits updates to the spreadsheet data
 */
export const SpreadsheetProvider = ({ children }: { children: ReactNode }) => {
    const [data, setData] = useState<SpreadsheetDataType>({});
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        // subscribe to spreadsheet data changes
        const subscription = SpreadsheetData.observable().subscribe((data) => {
            // emit updates to the spreadsheet data
            setData({ ...data });
        });

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setInitialized(true);

        return () => subscription.unsubscribe();
    }, []);

    const values = { data, initialized };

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
