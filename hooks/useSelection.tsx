"use client";

import { CellCoords } from "@/screens/spreadsheet/spreadsheet.model";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useMemo,
    useRef,
    useState,
} from "react";

interface SelectionState {
    startCell?: CellCoords;
    endCell?: CellCoords;
    isSelecting: boolean;
}

interface SelectionContextType {
    startCell?: CellCoords;
    endCell?: CellCoords;
    isSelecting: boolean;
    setSelection: (
        startCell?: CellCoords,
        endCell?: CellCoords,
        isSelecting?: boolean,
    ) => void;
    clearSelection: () => void;
    isCellSelected: (coords: CellCoords) => boolean;
    getSelectionBounds: () => {
        rowStart: number;
        rowEnd: number;
        colStart: number;
        colEnd: number;
    } | null;
    onSelectionChange: (
        callback: (startCell?: CellCoords, endCell?: CellCoords) => void,
    ) => () => void;
    selection: { start?: CellCoords; end?: CellCoords };
}

const SelectionContext = createContext<SelectionContextType | undefined>(
    undefined,
);

export const SelectionProvider = ({ children }: { children: ReactNode }) => {
    const [selection, setSelectionState] = useState<SelectionState>({
        startCell: null,
        endCell: null,
        isSelecting: false,
    });

    // Store callbacks for selection changes
    const callbacksRef = useRef<
        Set<(startCell?: CellCoords, endCell?: CellCoords) => void>
    >(new Set());

    // Helper function to compare cell coordinates
    const areCellsEqual = (cell1?: CellCoords, cell2?: CellCoords): boolean => {
        if (!cell1 && !cell2) return true;
        if (!cell1 || !cell2) return false;

        return cell1.ri === cell2.ri && cell1.ci === cell2.ci;
    };

    // Update selection state and notify callbacks
    const setSelection = useCallback(
        (
            newStartCell?: CellCoords,
            newEndCell?: CellCoords,
            newIsSelecting: boolean = false,
        ) => {
            // Check if selection has actually changed
            const startCellChanged = !areCellsEqual(
                selection.startCell,
                newStartCell,
            );
            const endCellChanged = !areCellsEqual(
                selection.endCell,
                newEndCell,
            );
            const isSelectingChanged = selection.isSelecting !== newIsSelecting;

            // Only update if something actually changed
            if (startCellChanged || endCellChanged || isSelectingChanged) {
                setSelectionState({
                    startCell: newStartCell,
                    endCell: newEndCell,
                    isSelecting: newIsSelecting,
                });

                // Notify all registered callbacks only if cells changed
                if (startCellChanged || endCellChanged) {
                    callbacksRef.current.forEach((callback) => {
                        callback(newStartCell, newEndCell);
                    });
                }
            }
        },
        [selection.startCell, selection.endCell, selection.isSelecting],
    );

    // Clear selection
    const clearSelection = useCallback(() => {
        setSelection(undefined, undefined, false);
    }, [setSelection]);

    // Check if a cell is selected
    const isCellSelected = useCallback(
        (coords: CellCoords) => {
            if (!selection.startCell || !selection.endCell) return false;

            const { startCell, endCell } = selection;
            const rowStart = Math.min(startCell.ri, endCell.ri);
            const rowEnd = Math.max(startCell.ri, endCell.ri);
            const colStart = Math.min(startCell.ci, endCell.ci);
            const colEnd = Math.max(startCell.ci, endCell.ci);

            return (
                coords.ri >= rowStart &&
                coords.ri <= rowEnd &&
                coords.ci >= colStart &&
                coords.ci <= colEnd
            );
        },
        [selection],
    );

    // Get selection bounds
    const getSelectionBounds = useCallback(() => {
        if (!selection.startCell || !selection.endCell) return null;

        const { startCell, endCell } = selection;

        return {
            rowStart: Math.min(startCell.ri, endCell.ri),
            rowEnd: Math.max(startCell.ri, endCell.ri),
            colStart: Math.min(startCell.ci, endCell.ci),
            colEnd: Math.max(startCell.ci, endCell.ci),
        };
    }, [selection]);

    // Register callback for selection changes
    const onSelectionChange = useCallback(
        (callback: (startCell?: CellCoords, endCell?: CellCoords) => void) => {
            callbacksRef.current.add(callback);

            return () => {
                callbacksRef.current.delete(callback);
            };
        },
        [],
    );

    const { startCell, endCell, isSelecting } = selection;

    const selectionBounds = useMemo(() => {
        if (!startCell || !endCell) return { start: undefined, end: undefined };

        const riMin = Math.min(startCell.ri, endCell.ri);
        const riMax = Math.max(startCell.ri, endCell.ri);
        const ciMin = Math.min(startCell.ci, endCell.ci);
        const ciMax = Math.max(startCell.ci, endCell.ci);

        const newStartCell = { ri: riMin, ci: ciMin };
        const newEndCell = { ri: riMax, ci: ciMax };

        return { start: newStartCell, end: newEndCell };
    }, [startCell, endCell]);

    const contextValue: SelectionContextType = {
        startCell,
        endCell,
        isSelecting,
        setSelection,
        clearSelection,
        isCellSelected,
        getSelectionBounds,
        onSelectionChange,
        selection: selectionBounds,
    };

    return (
        <SelectionContext.Provider value={contextValue}>
            {children}
        </SelectionContext.Provider>
    );
};

export const useSelection = () => {
    const context = useContext(SelectionContext);

    if (!context) {
        throw new Error("useSelection must be used within a SelectionProvider");
    }

    return context;
};
