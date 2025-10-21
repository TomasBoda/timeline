"use client";

import { Input } from "@/components/ui/input";
import { useFormula } from "@/hooks/useFormula";
import { useSelection } from "@/hooks/useSelection";
import { useMemo } from "react";
import { SpreadsheetUtils } from "./spreadsheet.utils";

export const Formula = () => {
    const formula = useFormula();
    const selection = useSelection();

    const selectedCellRange = useMemo(() => {
        const start = SpreadsheetUtils.cellCoordsToId(
            selection.selectedCells.start,
        );
        const end = SpreadsheetUtils.cellCoordsToId(
            selection.selectedCells.end,
        );

        if (start === end) {
            return start;
        }

        return `${start}:${end}`;
    }, [selection.selectedCells]);

    return (
        <div className="w-full grid grid-cols-[150px_1fr]">
            <Input
                type="text"
                value={selectedCellRange}
                className="w-full bg-background rounded-none shadow-none border-0 border-b border-r"
                disabled
            />

            <Input
                ref={formula.ref}
                type="text"
                value={formula.value}
                onChange={(e) => formula.setValue(e.target.value)}
                placeholder="fx"
                className="w-full bg-background rounded-none shadow-none border-0 border-b"
            />
        </div>
    );
};
