import {
    RefObject,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    memo,
    ReactNode,
} from "react";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    PANEL_CELL_COUNT,
    PANEL_CELLS,
    PANEL_COUNT,
    SPREADSHEET_COLS,
    SPREADSHEET_PANELS,
    SPREADSHEET_ROWS,
} from "./spreadsheet.constants";
import { SpreadsheetUtils } from "./spreadsheet.utils";
import { CellCoords } from "./spreadsheet.model";

interface UseRenderedPanelsProps {
    containerRef: RefObject<HTMLDivElement | null>;
}

const useRenderedPanels = ({ containerRef }: UseRenderedPanelsProps) => {
    const [renderedPanels, setRenderedPanels] = useState<number[]>([]);

    const panelBounds = useMemo(() => {
        if (!containerRef.current) return [];

        const panelBounds = [];

        for (let y = 0; y < PANEL_COUNT; y++) {
            for (let x = 0; x < PANEL_COUNT; x++) {
                const bounds = {
                    x: x * PANEL_CELL_COUNT * CELL_WIDTH,
                    y: y * PANEL_CELL_COUNT * CELL_HEIGHT,
                    width: PANEL_CELL_COUNT * CELL_WIDTH,
                    height: PANEL_CELL_COUNT * CELL_HEIGHT,
                };

                panelBounds.push(bounds);
            }
        }

        return panelBounds;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [containerRef.current]);

    const calculateRenderedPanels = useCallback(() => {
        if (!containerRef.current) return;

        const container = {
            x: containerRef.current.scrollLeft,
            y: containerRef.current.scrollTop,
            width: containerRef.current.clientWidth,
            height: containerRef.current.clientHeight,
        };

        const newRenderedPanels: number[] = [];

        for (let i = 0; i < panelBounds.length; i++) {
            const bounds = panelBounds[i];

            const intersects =
                container.x < bounds.x + bounds.width &&
                container.x + container.width > bounds.x &&
                container.y < bounds.y + bounds.height &&
                container.y + container.height > bounds.y;

            if (intersects) {
                newRenderedPanels.push(i);
            }
        }

        setRenderedPanels(newRenderedPanels);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [containerRef.current, panelBounds]);

    useEffect(() => {
        if (!containerRef.current) return;

        const ref = containerRef.current;

        calculateRenderedPanels();

        ref.addEventListener("scroll", calculateRenderedPanels);

        return () => {
            ref.removeEventListener("scroll", calculateRenderedPanels);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [containerRef.current, calculateRenderedPanels]);

    return { renderedPanels };
};

interface VirtualizedSpreadsheetProps {
    children: (props: CellCoords) => ReactNode;
}

export const VirtualizedSpreadsheet = memo(
    ({ children }: VirtualizedSpreadsheetProps) => {
        const containerRef = useRef<HTMLDivElement>(null);
        const { renderedPanels } = useRenderedPanels({ containerRef });

        const spreadsheetSize = useMemo(() => {
            const width = SPREADSHEET_COLS * CELL_WIDTH;
            const height = SPREADSHEET_ROWS * CELL_HEIGHT;
            return { width, height };
        }, []);

        const leftCells = useMemo(() => {
            const cells = new Array(SPREADSHEET_ROWS)
                .fill(0)
                .map((_, index) => index + 1);
            return cells;
        }, []);

        const topCells = useMemo(() => {
            const cells = new Array(SPREADSHEET_COLS)
                .fill(0)
                .map((_, index) => index + 1);
            return cells;
        }, []);

        const getPanelRowAndColumn = (panelIndex: number) => {
            const panelRow = Math.floor(panelIndex / PANEL_COUNT);
            const panelCol = panelIndex % PANEL_COUNT;
            return { panelRow, panelCol };
        };

        const getCellRowAndColumn = (
            cellIndex: number,
            panelRow: number,
            panelCol: number,
        ) => {
            const cellRow =
                panelRow * PANEL_CELL_COUNT +
                Math.floor(cellIndex / PANEL_CELL_COUNT);
            const cellCol =
                panelCol * PANEL_CELL_COUNT + (cellIndex % PANEL_CELL_COUNT);
            return { cellRow, cellCol };
        };

        return (
            <div
                ref={containerRef}
                className="w-full h-full overflow-auto relative"
            >
                <div
                    className="flex flex-row"
                    style={{
                        width: spreadsheetSize.width + CELL_WIDTH / 3,
                        height: spreadsheetSize.height + CELL_HEIGHT,
                    }}
                >
                    <div
                        className=" flex flex-col sticky left-0 z-20"
                        style={{
                            width: CELL_WIDTH / 3,
                            height: spreadsheetSize.height + CELL_HEIGHT,
                        }}
                    >
                        <div
                            className="sticky top-0 left-0 z-15 bg-muted border-b border-r flex flex-col items-center justify-center"
                            style={{
                                width: CELL_WIDTH / 3,
                                height: CELL_HEIGHT,
                            }}
                        />

                        {leftCells.map((cell) => (
                            <div
                                className="z-10 bg-muted border-b border-r flex flex-col items-center justify-center text-xs text-primary/80 font-medium"
                                style={{
                                    width: CELL_WIDTH / 3,
                                    height: CELL_HEIGHT,
                                }}
                                key={cell}
                            >
                                {cell}
                            </div>
                        ))}
                    </div>

                    <div
                        style={{
                            width: spreadsheetSize.width,
                            height: spreadsheetSize.height + CELL_HEIGHT,
                        }}
                    >
                        <div
                            className="flex flex-row sticky top-0 z-15"
                            style={{
                                width: spreadsheetSize.width,
                                height: CELL_HEIGHT,
                            }}
                        >
                            {topCells.map((cell) => (
                                <div
                                    className="z-10 bg-muted border-b border-r flex flex-col items-center justify-center text-xs text-primary/80 font-medium"
                                    style={{
                                        width: CELL_WIDTH,
                                        height: CELL_HEIGHT,
                                    }}
                                    key={cell}
                                >
                                    {SpreadsheetUtils.colIndexToText(cell - 1)}
                                </div>
                            ))}
                        </div>

                        <div
                            className="grid"
                            style={{
                                ...spreadsheetSize,
                                gridTemplateColumns: `repeat(${PANEL_COUNT}, auto)`,
                            }}
                        >
                            {SPREADSHEET_PANELS.map((panel, panelIndex) => {
                                const panelId = `panel-${panelIndex}`;
                                const shouldRender =
                                    renderedPanels.includes(panelIndex);

                                if (!shouldRender) {
                                    return (
                                        <div
                                            style={{
                                                width:
                                                    PANEL_CELL_COUNT *
                                                    CELL_WIDTH,
                                                height:
                                                    PANEL_CELL_COUNT *
                                                    CELL_HEIGHT,
                                            }}
                                            key={panelId}
                                        />
                                    );
                                }

                                const { panelRow, panelCol } =
                                    getPanelRowAndColumn(panelIndex);

                                return (
                                    <div
                                        id={panelId}
                                        className="grid"
                                        style={{
                                            width:
                                                PANEL_CELL_COUNT * CELL_WIDTH,
                                            height:
                                                PANEL_CELL_COUNT * CELL_HEIGHT,
                                            gridTemplateColumns: `repeat(${PANEL_CELL_COUNT}, auto)`,
                                        }}
                                        key={panelId}
                                    >
                                        {PANEL_CELLS.map((cell, cellIndex) => {
                                            const { cellRow, cellCol } =
                                                getCellRowAndColumn(
                                                    cellIndex,
                                                    panelRow,
                                                    panelCol,
                                                );

                                            return children({
                                                ri: cellRow,
                                                ci: cellCol,
                                            });
                                        })}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        );
    },
);
