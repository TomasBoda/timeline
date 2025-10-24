"use client";

import { Input } from "@/components/ui/input";
import { useFormula } from "@/hooks/useFormula";
import { useSelection } from "@/hooks/useSelection";
import { useMemo } from "react";
import { SpreadsheetUtils } from "./spreadsheet.utils";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { useStepper } from "@/hooks/useStepper";
import { useTimelapse } from "@/hooks/useTimelapse";
import { CellId } from "./spreadsheet.model";
import { Processor } from "@/engine/processor";
import { useSyntaxHighlighting } from "@/hooks/useSyntaxHighlighting";
import { SPREADSHEET_ROWS } from "./spreadsheet.constants";

export const Formula = () => {
    const formula = useFormula();
    const selection = useSelection();
    const spreadsheet = useSpreadsheet();
    const stepper = useStepper();
    const timelapse = useTimelapse();

    const { highlighted } = useSyntaxHighlighting({ value: formula.value });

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

    const onFormulaEnter = () => {
        stepper.setStep(0);

        const cells = Object.keys(spreadsheet.data) as CellId[];
        const newTimelapse = Processor.process(
            cells,
            new Map(),
            0,
            stepper.steps,
        );
        timelapse.setTimelapse(newTimelapse);
    };

    const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            event.preventDefault();
            onFormulaEnter();
            formula.ref.current?.blur();
        }
    };

    return (
        <div className="grid w-full grid-cols-[150px_1fr]">
            <Input
                type="text"
                value={selectedCellRange}
                className="bg-background w-full rounded-none border-0 border-r border-b shadow-none"
                disabled
            />

            <div className="relative w-full">
                <div
                    className="absolue top-0 left-0 h-full w-full px-3 py-1 pt-2 font-mono text-sm! font-medium"
                    dangerouslySetInnerHTML={{ __html: highlighted }}
                />

                <Input
                    ref={formula.ref}
                    type="text"
                    value={formula.value}
                    onChange={(e) => formula.setValue(e.target.value)}
                    onKeyDown={onKeyDown}
                    placeholder="fx"
                    className="caret-primary absolute top-0 left-0 w-full rounded-none border-0 border-b bg-transparent font-mono text-transparent shadow-none"
                    onFocus={() => formula.setIsFocused(true)}
                    onBlur={() => formula.setIsFocused(false)}
                />
            </div>
        </div>
    );
};
