"use client";

import { TriangleAlert } from "lucide-react";
import { CELL_HEIGHT, CELL_WIDTH } from "../spreadsheet.constants";
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card";
import { CellData } from "../spreadsheet.component";

export const GridCell = ({ ri, ci, value, isError, isEditing }: CellData) => {
    const top = ri * CELL_HEIGHT;
    const left = ci * CELL_WIDTH;

    return (
        <div
            className="text-primary absolute z-10 flex items-center bg-transparent font-normal outline-none select-none"
            style={{
                left: `${left + 0.1}px`,
                top: `${top + 0.1}px`,
                width: `${CELL_WIDTH - 0.2}px`,
                height: `${CELL_HEIGHT - 0.2}px`,
                fontSize: "12px",
            }}
        >
            <div className="h-full w-full overflow-visible px-2 py-1">
                {isError ? (
                    <HoverCard openDelay={100}>
                        <HoverCardTrigger className="w-full" asChild>
                            <span className="w-full truncate">#ERROR!</span>
                        </HoverCardTrigger>

                        <HoverCardContent
                            className="rounded-sm px-3 py-3 shadow-none"
                            align="start"
                        >
                            <p className="flex flex-row items-center gap-2 text-xs text-(--error-text)">
                                <TriangleAlert size={16} />
                                {value}
                            </p>
                        </HoverCardContent>
                    </HoverCard>
                ) : (
                    <>
                        {isEditing ? (
                            <span className="w-full truncate">{value}</span>
                        ) : (
                            <span className="line-clamp-1 w-full truncate">
                                {value}
                            </span>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};
