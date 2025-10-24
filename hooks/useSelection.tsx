"use client";

import {
    DEFAULT_CELL,
    SPREADSHEET_COLS,
    SPREADSHEET_ROWS,
} from "@/screens/spreadsheet/spreadsheet.constants";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import {
    createContext,
    Dispatch,
    ReactNode,
    SetStateAction,
    useCallback,
    useContext,
    useMemo,
    useState,
} from "react";
import { CellCoords } from "@/screens/spreadsheet/spreadsheet.model";

type SelectionContextType = {
    selectedCells: {
        start: CellCoords;
        end: CellCoords;
    };
    setSelectedCells: Dispatch<
        SetStateAction<{
            start: CellCoords;
            end: CellCoords;
        }>
    >;
    selectAll: () => void;
    isCellSelected: (coords: CellCoords) => boolean;
    listeners: {
        handleMouseDown: (coords: CellCoords, dragWithCopy?: boolean) => void;
        handleMouseMove: (coords: CellCoords) => void;
        handleMouseUp: () => void;
    };
    dragWithCopy: boolean;
    selectionBounds?: {
        rowStart: number;
        rowEnd: number;
        colStart: number;
        colEnd: number;
    };
};

const SelectionContext = createContext<SelectionContextType | undefined>(
    undefined,
);

export const SelectionProvider = ({ children }: { children: ReactNode }) => {
    const [selectedCells, setSelectedCells] = useState<{
        start: CellCoords;
        end: CellCoords;
    }>({
        start: SpreadsheetUtils.cellIdToCoords(DEFAULT_CELL),
        end: SpreadsheetUtils.cellIdToCoords(DEFAULT_CELL),
    });
    const [dragging, setDragging] = useState(false);
    const [startPos, setStartPos] = useState({ ri: null, ci: null });

    const [dragWithCopy, setDragWithCopy] = useState(false);

    const [selectionBounds, setSelectionBounds] = useState<{
        rowStart: number;
        rowEnd: number;
        colStart: number;
        colEnd: number;
    }>();

    const handleMouseDown = useCallback(
        ({ ri, ci }: CellCoords, dragWithCopy = false) => {
            setDragWithCopy(dragWithCopy);
            setDragging(true);
            setStartPos({ ri, ci });

            if (!dragWithCopy) {
                setSelectionBounds({
                    rowStart: ri,
                    rowEnd: ri,
                    colStart: ci,
                    colEnd: ci,
                });
                setSelectedCells({
                    start: { ri, ci },
                    end: { ri, ci },
                });
            }
        },
        [],
    );

    const handleMouseMove = useCallback(
        ({ ri, ci }: CellCoords) => {
            if (!dragging) return;

            if (!dragWithCopy) {
                const rowStart = Math.min(startPos.ri, ri);
                const rowEnd = Math.max(startPos.ri, ri);
                const colStart = Math.min(startPos.ci, ci);
                const colEnd = Math.max(startPos.ci, ci);

                setSelectionBounds({ rowStart, rowEnd, colStart, colEnd });
                setSelectedCells({
                    start: { ri: startPos.ri, ci: startPos.ci },
                    end: { ri, ci },
                });
            } else if (selectionBounds) {
                const { rowStart, rowEnd, colStart, colEnd } = selectionBounds;

                const rowDelta = ri - rowEnd;
                const colDelta = ci - colEnd;

                const rowExtend = rowDelta > 0 ? rowDelta : 0;
                const colExtend = colDelta > 0 ? colDelta : 0;

                const newRowEnd = rowEnd + rowExtend;
                const newColEnd = colEnd + colExtend;

                setSelectedCells({
                    start: { ri: rowStart, ci: colStart },
                    end: { ri: newRowEnd, ci: newColEnd },
                });
            }
        },
        [dragging, dragWithCopy, startPos, selectionBounds],
    );

    const handleMouseUp = useCallback(() => {
        setDragging(false);
        setDragWithCopy(false);
    }, []);

    const isCellSelected = useCallback(
        ({ ri, ci }: CellCoords) => {
            if (!selectedCells) return false;

            const { start, end } = selectedCells;
            const rowStart = Math.min(start.ri, end.ri);
            const rowEnd = Math.max(start.ri, end.ri);
            const colStart = Math.min(start.ci, end.ci);
            const colEnd = Math.max(start.ci, end.ci);

            return (
                ri >= rowStart && ri <= rowEnd && ci >= colStart && ci <= colEnd
            );
        },
        [selectedCells],
    );

    const selectAll = useCallback(() => {
        setSelectedCells({
            start: { ri: 0, ci: 0 },
            end: { ri: SPREADSHEET_ROWS - 1, ci: SPREADSHEET_COLS - 1 },
        });
    }, []);

    const listeners = useMemo(
        () => ({
            handleMouseDown,
            handleMouseMove,
            handleMouseUp,
        }),
        [handleMouseDown, handleMouseMove, handleMouseUp],
    );

    const values = useMemo(
        () => ({
            selectedCells,
            setSelectedCells,
            isCellSelected,
            listeners,
            dragWithCopy,
            selectionBounds,
            selectAll,
        }),
        [
            selectedCells,
            isCellSelected,
            listeners,
            dragWithCopy,
            selectionBounds,
        ],
    );

    return (
        <SelectionContext.Provider value={values}>
            {children}
        </SelectionContext.Provider>
    );
};

export const useSelection = () => {
    const context = useContext(SelectionContext);

    if (!context) {
        throw new Error("useSelection must be used within a SelectionContext");
    }

    return context;
};
