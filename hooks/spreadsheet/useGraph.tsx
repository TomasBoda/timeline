"use client";

import { CellId, SheetCellId } from "@/core/types";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from "react";
// @ts-ignore
import { v4 as uuidv4 } from "uuid";

export interface GraphCell {
    id: string;
    /** Sheet-qualified ID of the cell whose value is displayed in the graph */
    cellId: SheetCellId;
    title: string;
    /** Sheet the graph is placed on */
    sheet: string;
    /** Top-left cell of the graph area (inside the graph sheet) */
    startCell: CellId;
    /** Bottom-right cell of the graph area (inside the graph sheet) */
    endCell: CellId;
}

type CreateGraphCellFunction = (data: Omit<GraphCell, "id">) => void;
type UpdateGraphCellFunction = (
    id: string,
    data: Omit<GraphCell, "id" | "sheet" | "startCell" | "endCell">,
) => void;
type RemoveGraphCellFunction = (id: string) => void;

type GraphContextType = {
    pinnedCell?: SheetCellId;
    setPinnedCell: (pinnedCell?: SheetCellId | undefined) => void;
    graphCells: GraphCell[];
    setGraphCells: (graphCells: GraphCell[]) => void;
    create: CreateGraphCellFunction;
    update: UpdateGraphCellFunction;
    remove: RemoveGraphCellFunction;
};

const GraphContext = createContext<GraphContextType | undefined>(undefined);

interface GraphProviderProps {
    defaultPinnedCell?: SheetCellId;
    defaultGraphCells?: GraphCell[];
    children: ReactNode;
}

export const GraphProvider = ({
    defaultPinnedCell,
    defaultGraphCells,
    children,
}: GraphProviderProps) => {
    const [pinnedCell, setPinnedCell] = useState<SheetCellId | undefined>(
        defaultPinnedCell,
    );
    const [graphCells, setGraphCells] = useState<GraphCell[]>(
        defaultGraphCells ?? [],
    );

    const create: CreateGraphCellFunction = useCallback(
        (data: Omit<GraphCell, "id">) => {
            const id = uuidv4();
            const graphCell: GraphCell = { id, ...data };
            setGraphCells((prev) => [...prev, graphCell]);
        },
        [],
    );

    const update: UpdateGraphCellFunction = useCallback(
        (
            id: string,
            data: Omit<GraphCell, "id" | "sheet" | "startCell" | "endCell">,
        ) => {
            setGraphCells((prev) =>
                prev.map((graphCell) =>
                    graphCell.id === id ? { ...graphCell, ...data } : graphCell,
                ),
            );
        },
        [],
    );

    const remove: RemoveGraphCellFunction = useCallback((id: string) => {
        setGraphCells((prev) =>
            prev.filter((graphCell) => graphCell.id !== id),
        );
    }, []);

    const values = {
        pinnedCell,
        setPinnedCell,
        graphCells,
        setGraphCells,
        create,
        update,
        remove,
    };

    return (
        <GraphContext.Provider value={values}>{children}</GraphContext.Provider>
    );
};

/** Hook that manages the global state of spreadsheet cell graphs */
export const useGraph = () => {
    const context = useContext(GraphContext);

    if (!context) {
        throw new Error("useGraph must be used within a GraphContext");
    }

    return context;
};
