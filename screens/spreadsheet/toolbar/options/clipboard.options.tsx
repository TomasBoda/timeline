"use client";

import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { SpreadsheetData } from "@/core/data";
import { SheetCellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { useEngine } from "@/hooks/engine/useEngine";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { useClipboard } from "@/hooks/spreadsheet/useClipboard";
import { useFormula } from "@/hooks/spreadsheet/useFormula";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import { Clipboard, Copy } from "lucide-react";
import { useCallback } from "react";

export const ClipboardOptions = () => {
    const selection = useSelection();
    const clipboard = useClipboard();
    const formula = useFormula();
    const message = useMessage();
    const engine = useEngine();
    const { toSheetCellId } = useSpreadsheet();

    const onCopyClick = useCallback(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) return;

        const start = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.start,
        );
        const end = SpreadsheetUtils.cellIdToCoords(selection.normalized.end);

        const cells: SheetCellId[] = [];

        for (let ri = start.ri; ri <= end.ri; ri++) {
            for (let ci = start.ci; ci <= end.ci; ci++) {
                cells.push(
                    toSheetCellId(SpreadsheetUtils.cellCoordsToId({ ri, ci })),
                );
            }
        }

        clipboard.copy(cells);
        message.show(MessageType.Success, "Copied to clipboard");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.normalized, toSheetCellId]);

    const onPasteClick = useCallback(() => {
        if (!selection.normalized?.start) return;
        const cellId = toSheetCellId(selection.normalized.start);
        const pastedCells = clipboard.paste(cellId);
        formula.setValue(SpreadsheetData.get(cellId).formula ?? "");
        engine.build(pastedCells);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.normalized?.start, toSheetCellId]);

    return (
        <>
            <Hint label="Paste">
                <Button variant="ghost" size="icon-sm" onClick={onPasteClick}>
                    <Clipboard />
                </Button>
            </Hint>

            <Hint label="Copy">
                <Button variant="ghost" size="icon-sm" onClick={onCopyClick}>
                    <Copy />
                </Button>
            </Hint>
        </>
    );
};
