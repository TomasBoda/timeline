"use client";

import { Input } from "@/components/ui/input";
import { useContainerRef } from "@/hooks/misc/useContainerRef";
import { useEngine } from "@/hooks/engine/useEngine";
import { useFormula } from "@/hooks/spreadsheet/useFormula";
import { useSyntaxHighlighting } from "@/hooks/ui/useSyntaxHighlighting";
import { useMemo } from "react";
import { useSelection } from "../../../hooks/spreadsheet/useSelection";
import { CELL_WIDTH, ROWS } from "../spreadsheet.constants";
import { SpreadsheetData } from "../spreadsheet.data";
import { SpreadsheetUtils } from "../spreadsheet.utils";

export const Formula = () => {
    const formula = useFormula();
    const selection = useSelection();
    const engine = useEngine();

    const { containerRef } = useContainerRef();

    const { highlighted } = useSyntaxHighlighting({ value: formula.value });

    const selectionIndicator = useMemo(() => {
        if (!selection.normalized?.start && !selection.normalized?.end)
            return "";

        const startCellId = selection.normalized.start;
        const endCellId = selection.normalized.end;

        if (startCellId === endCellId) {
            return startCellId;
        }

        return `${startCellId}:${endCellId}`;
    }, [selection.normalized]);

    const shiftCellDown = () => {
        if (!selection.normalized?.start || !selection.normalized?.end) return;
        if (selection.normalized.start !== selection.normalized.end) return;

        const { ri, ci } = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.start,
        );

        const newRi = Math.min(ROWS - 1, ri + 1);
        const newCi = ci;

        const newCellId = SpreadsheetUtils.cellCoordsToId({
            ri: newRi,
            ci: newCi,
        });
        selection.select({ start: newCellId, end: newCellId });
        formula.setValue(SpreadsheetData.get(newCellId).formula);
    };

    const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            event.preventDefault();
            event.stopPropagation();
            formula.ref.current?.blur();
            containerRef.current?.focus();

            const cellId = selection.selection?.start;
            if (cellId) engine.build([cellId]);

            shiftCellDown();
            return;
        }

        if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            formula.ref.current?.blur();
            containerRef.current?.focus();
            return;
        }
    };

    return (
        <div
            className="grid w-full"
            style={{
                gridTemplateColumns: `${CELL_WIDTH + 0.5}px 1fr`,
            }}
        >
            <Input
                type="text"
                value={selectionIndicator}
                className="bg-background w-full rounded-none border-0 border-r border-b shadow-none"
                disabled
            />

            <div className="relative w-full">
                <div
                    className="absolue top-0 left-0 h-full w-full px-3 py-1 pt-2 font-mono text-sm! font-medium"
                    dangerouslySetInnerHTML={{ __html: highlighted }}
                />

                <Input
                    // eslint-disable-next-line react-hooks/refs
                    ref={formula.ref}
                    type="text"
                    // eslint-disable-next-line react-hooks/refs
                    value={formula.value}
                    onChange={(e) => formula.setValue(e.target.value)}
                    onKeyDown={onKeyDown}
                    placeholder="fx"
                    className="caret-primary absolute top-0 left-0 w-full rounded-none border-0 border-b bg-transparent font-mono text-transparent shadow-none"
                    onFocus={() => formula.setIsFocused(true)}
                    onBlur={() => formula.setIsFocused(false)}
                    spellCheck={false}
                />
            </div>
        </div>
    );
};
