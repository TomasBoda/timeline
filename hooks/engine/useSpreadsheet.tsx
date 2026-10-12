"use client";

import { DEFAULT_SHEET } from "@/core/constants";
import { SpreadsheetData } from "@/core/data";
import { CellId, SheetCellId, SpreadsheetDataType } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";

type SpreadsheetContextType = {
    data: SpreadsheetDataType;
    sheets: string[];
    activeSheet: string;
    setActiveSheet: (sheet: string) => void;
    toSheetCellId: (cellId: CellId) => SheetCellId;
    initialized: boolean;
};

const SpreadsheetContext = createContext<SpreadsheetContextType | undefined>(
    undefined,
);

export const SpreadsheetProvider = ({ children }: { children: ReactNode }) => {
    const [data, setData] = useState<SpreadsheetDataType>({});
    const [sheets, setSheets] = useState<string[]>(() =>
        SpreadsheetData.getSheets(),
    );
    const [selectedSheet, setActiveSheet] = useState<string>(DEFAULT_SHEET);
    const [initialized, setInitialized] = useState(false);

    // falls back to the first sheet if the selected sheet does not exist (anymore)
    const activeSheet = sheets.includes(selectedSheet)
        ? selectedSheet
        : (sheets[0] ?? DEFAULT_SHEET);

    useEffect(() => {
        // subscribe to spreadsheet data changes
        const subscription = SpreadsheetData.observable().subscribe((state) => {
            // emit updates to the spreadsheet data
            setData({ ...state.data });
            setSheets([...state.sheets]);
        });

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setInitialized(true);

        return () => subscription.unsubscribe();
    }, []);

    /**
     * Qualifies a cell ID of the active sheet with the sheet name
     * @param cellId cell ID inside the active sheet (e.g. A1)
     * @returns sheet-qualified cell ID (e.g. Sheet 1!A1)
     */
    const toSheetCellId = useCallback(
        (cellId: CellId) => SpreadsheetUtils.toSheetCellId(activeSheet, cellId),
        [activeSheet],
    );

    const values = {
        data,
        sheets,
        activeSheet,
        setActiveSheet,
        toSheetCellId,
        initialized,
    };

    return (
        <SpreadsheetContext.Provider value={values}>
            {children}
        </SpreadsheetContext.Provider>
    );
};

/**  Hook that manages the global state of the spreadsheet sheets and cells */
export const useSpreadsheet = () => {
    const context = useContext(SpreadsheetContext);

    if (!context) {
        throw new Error(
            "useSpreadsheet must be used within a SpreadsheetContext",
        );
    }

    return context;
};
