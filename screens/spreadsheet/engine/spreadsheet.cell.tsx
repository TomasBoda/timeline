import { Badge } from "@/components/ui/badge";
import {
    BooleanValue,
    ShapeType,
    ShapeValue,
    Value,
    ValueType,
} from "@/engine/runtime";
import { CellData } from "@/hooks/useCellData";
import { cn } from "@/utils/utils";
import { useEffect } from "react";
import { CELL_HEIGHT, CELL_WIDTH } from "../spreadsheet.constants";
// @ts-ignore
import { compost } from "compostjs";

const COLORS = {
    GREEN: {
        BACKGROUND: "rgb(235,251,240)",
        TEXT: "rgb(88,177,95)",
        BORDER: "rgb(225, 239, 227)",
    },
    RED: {
        BACKGROUND: "rgb(249,236,235)",
        TEXT: "rgb(214,76,63)",
        BORDER: "rgb(241, 221, 218)",
    },
    ORANGE: {
        BACKGROUND: "rgb(252,248,232)",
        TEXT: "rgb(217,140,50)",
        BORDER: "rgb(248, 240, 213)",
    },
    BLUE: {
        BACKGROUND: "rgb(235,242,254)",
        TEXT: "rgb(60,135,236)",
        BORDER: "rgb(212, 234, 253)",
    },
    GRAY: {
        BACKGROUND: "rgba(0,0,0,0.08)",
        TEXT: "rgba(0,0,0,0.75)",
        BORDER: "rgba(0,0,0,0.05)",
    },
};

interface BooleanCellProps {
    value: BooleanValue;
}

/**
 * Component that renders a spreadsheet cell with a boolean value
 * @param value boolean value of the cell
 */
const BooleanCell = ({ value }: BooleanCellProps) => {
    return (
        <Badge
            variant="default"
            className="border px-2 py-px text-[10px] font-semibold"
            style={{
                backgroundColor: value.value
                    ? COLORS.GREEN.BACKGROUND
                    : COLORS.RED.BACKGROUND,
                color: value.value ? COLORS.GREEN.TEXT : COLORS.RED.TEXT,
                borderColor: value.value
                    ? COLORS.GREEN.BORDER
                    : COLORS.RED.BORDER,
            }}
        >
            {value.value ? "TRUE" : "FALSE"}
        </Badge>
    );
};

/**
 * Component that renders a spreadsheet cell with a null value
 */
const NullCell = () => {
    return (
        <Badge
            variant="default"
            className="border px-2 py-px text-[10px] font-semibold"
            style={{
                backgroundColor: COLORS.BLUE.BACKGROUND,
                color: COLORS.BLUE.TEXT,
                borderColor: COLORS.BLUE.BORDER,
            }}
        >
            NULL
        </Badge>
    );
};

interface ShapeCellProps {
    value: ShapeValue;
}

/**
 * Component that renders a spreadsheet cell with a shape value
 * @param value shape value of the cell
 */
const ShapeCell = ({ value }: ShapeCellProps) => {
    return (
        <Badge
            variant="default"
            className="border px-2 py-px text-[10px] font-semibold"
            style={{
                backgroundColor: COLORS.GRAY.BACKGROUND,
                color: COLORS.GRAY.TEXT,
                borderColor: COLORS.GRAY.BORDER,
            }}
        >
            {value.label}
        </Badge>
    );
};

/**
 * Component that renders a spreadsheet cell with a point value
 */
const PointCell = () => {
    return (
        <Badge
            variant="default"
            className="border px-2 py-px text-[10px] font-semibold"
            style={{
                backgroundColor: COLORS.GRAY.BACKGROUND,
                color: COLORS.GRAY.TEXT,
                borderColor: COLORS.GRAY.BORDER,
            }}
        >
            POINT
        </Badge>
    );
};

interface SpreadsheetCellValueProps {
    value: string;
    runtimeValue?: Value;
}

/**
 * Component that renders the value of a spreadsheet cell
 * @param value textual representation of the cell's value
 * @param runtimeValue runtime value of the cell (optional)
 */
const SpreadsheetCellValue = ({
    value,
    runtimeValue,
}: SpreadsheetCellValueProps) => {
    switch (runtimeValue?.type) {
        case ValueType.Boolean:
            return <BooleanCell value={runtimeValue as BooleanValue} />;
        case ValueType.Null:
            return <NullCell />;
        case ValueType.Shape:
            return <ShapeCell value={runtimeValue as ShapeValue} />;
        case ValueType.Point:
            return <PointCell />;
        default:
            return <>{value}</>;
    }
};

/**
 * Renders the provided spreadsheet cell and its contents
 * @param ri row index of the cell
 * @param ci column index of the cell
 * @param value textual representation of the cell's value
 * @param runtimeValue runtime value of the cell (optional)
 * @param isEditing whether the cell is being edited
 * @param data cell data (styling, alignment, ...)
 */
export const SpreadsheetCell = ({
    ri,
    ci,
    value,
    runtimeValue,
    isEditing,
    data,
}: CellData) => {
    const top = ri * CELL_HEIGHT - 0.7;
    const left = ci * CELL_WIDTH;
    const width = CELL_WIDTH;
    const height = CELL_HEIGHT + 0.2;

    const isBold = data.bold ?? false;
    const isItalic = data.italic ?? false;
    const isUnderline = data.underline ?? false;
    const fontSize = data.fontSize ?? 12;
    const align = data.align ?? "left";
    const color = data.color ?? "#000000";
    const backgroundColor = data.background ?? "transparent";

    const containerStyle = { left, top, width, height, color, backgroundColor };

    const cellStyle = {
        fontWeight: isBold ? "600" : "400",
        fontStyle: isItalic ? "italic" : "normal",
        textDecoration: isUnderline ? "underline" : "none",
        textUnderlineOffset: isUnderline ? "2px" : "0px",
        fontSize,
        textAlign: align,
    };

    const canvasId = `graph-canvas-${ri}-${ci}`;
    const isGraph =
        runtimeValue?.type === ValueType.Shape &&
        !!(runtimeValue as ShapeValue).isGraph;

    // render the graph canvas if the cell is a graph cell
    useEffect(() => {
        if (!isGraph) return;
        if (
            runtimeValue?.type !== ValueType.Shape ||
            !(runtimeValue as ShapeValue).isGraph
        )
            return;

        const shape = runtimeValue.value as ShapeType;

        try {
            compost.render(canvasId, shape);
        } catch (error) {
            const container = document.getElementById(canvasId);
            if (!container) return;
            container.innerHTML = "";
        }
    }, [isGraph, canvasId, runtimeValue]);

    return (
        <div
            className={cn(
                "text-primary absolute z-10 flex items-center bg-transparent p-0 px-1.5 font-normal outline-none select-none",
                isGraph && "px-0",
            )}
            style={containerStyle}
        >
            {isEditing ? (
                <span className="line-clamp-1 truncate text-[12px]">
                    {value}
                </span>
            ) : (
                <>
                    {isGraph ? (
                        <div className="h-full w-full" id={canvasId} />
                    ) : (
                        <span
                            className="line-clamp-1 w-full truncate"
                            style={cellStyle}
                        >
                            <SpreadsheetCellValue
                                value={value}
                                runtimeValue={runtimeValue}
                            />
                        </span>
                    )}
                </>
            )}
        </div>
    );
};
