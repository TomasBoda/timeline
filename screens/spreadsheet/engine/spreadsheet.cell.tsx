import { ShapeType, ShapeValue, ValueType } from "@/engine/runtime";
import { CellData } from "@/hooks/useCellData";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { CELL_HEIGHT, CELL_WIDTH } from "../spreadsheet.constants";
// @ts-ignore
import { compost } from "compostjs";

/**
 * Renders the provided spreadsheet cell and its contents
 */
export const SpreadsheetCell = ({
    ri,
    ci,
    value,
    runtimeValue,
    isEditing,
    data,
}: CellData) => {
    const top = ri * CELL_HEIGHT;
    const left = ci * CELL_WIDTH + 0.5;
    const width = CELL_WIDTH - 1;
    const height = CELL_HEIGHT - 1;

    const isBold = data.bold ?? false;
    const isItalic = data.italic ?? false;
    const isUnderline = data.underline ?? false;
    const fontSize = data.fontSize ?? 12;
    const align = data.align ?? "left";
    const color = data.color ?? "#000000";
    const background = data.background ?? "transparent";

    const canvasId = `graph-canvas-${ri}-${ci}`;
    const isGraph =
        runtimeValue?.type === ValueType.Shape &&
        !!(runtimeValue as ShapeValue).isGraph;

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
                "text-primary absolute z-10 flex items-center bg-transparent p-0 px-2 font-normal outline-none select-none",
                isGraph && "px-0",
            )}
            style={{
                left: `${left}px`,
                top: `${top}px`,
                width: `${width}px`,
                height: `${height}px`,

                color,
                backgroundColor: background,
            }}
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
                            style={{
                                fontWeight: isBold ? "bold" : "normal",
                                fontStyle: isItalic ? "italic" : "normal",
                                textDecoration: isUnderline
                                    ? "underline"
                                    : "none",
                                textUnderlineOffset: isUnderline
                                    ? "2px"
                                    : "0px",
                                fontSize,
                                textAlign: align,
                            }}
                        >
                            {value}
                        </span>
                    )}
                </>
            )}
        </div>
    );
};
