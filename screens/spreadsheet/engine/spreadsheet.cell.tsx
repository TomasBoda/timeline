import { Badge } from "@/components/ui/badge";
import { ValueType } from "@/engine/runtime";
import { cn } from "@/lib/utils";
import { CELL_HEIGHT, CELL_WIDTH } from "../spreadsheet.constants";
import { CellData } from "./spreadsheet.wrapper";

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

    const showBadge =
        runtimeValue &&
        [
            ValueType.Point,
            ValueType.CategoricalCoord,
            ValueType.Scale,
            ValueType.Shape,
            ValueType.Graph,
        ].includes(runtimeValue?.type);

    return (
        <div
            className={cn(
                "text-primary absolute z-10 flex items-center bg-transparent p-0 px-2 font-normal outline-none select-none",
                showBadge && !isEditing && "px-0.5",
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
                    {showBadge ? (
                        <Badge
                            variant="outline"
                            className="px-1.5 py-0 text-[10px]"
                        >
                            {runtimeValue?.type === ValueType.Point && "Point"}
                            {runtimeValue?.type ===
                                ValueType.CategoricalCoord &&
                                "CategoricalCoord"}
                            {runtimeValue?.type === ValueType.Scale && "Scale"}
                            {runtimeValue?.type === ValueType.Shape && "Shape"}
                            {runtimeValue?.type === ValueType.Graph && "Graph"}
                        </Badge>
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
