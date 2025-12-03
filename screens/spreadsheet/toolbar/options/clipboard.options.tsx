"use client";

import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { useClipboard } from "@/hooks/useClipboard";
import { useFormula } from "@/hooks/useFormula";
import { useSelection } from "@/hooks/useSelection";
import { Check, Clipboard, Copy } from "lucide-react";
import { useCallback } from "react";
import { toast } from "sonner";
import { SpreadsheetData } from "../../spreadsheet.data";
import { CellId } from "../../spreadsheet.model";
import { SpreadsheetUtils } from "../../spreadsheet.utils";

export const ClipboardOptions = () => {
    const selection = useSelection();
    const clipboard = useClipboard();
    const formula = useFormula();

    const onCopyClick = useCallback(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) return;

        const start = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.start,
        );
        const end = SpreadsheetUtils.cellIdToCoords(selection.normalized.end);

        const cells: CellId[] = [];

        for (let ri = start.ri; ri <= end.ri; ri++) {
            for (let ci = start.ci; ci <= end.ci; ci++) {
                cells.push(SpreadsheetUtils.cellCoordsToId({ ri, ci }));
            }
        }

        clipboard.copy(cells);

        toast.success("Copied to clipboard", {
            style: { borderRadius: "1000px" },
            icon: <Check className="size-4 text-[#539641]" />,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.normalized]);

    const onPasteClick = useCallback(() => {
        if (!selection.normalized?.start) return;
        const cellId = selection.normalized.start;
        clipboard.paste(cellId);
        formula.setValue(SpreadsheetData.get(cellId).formula ?? "");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selection.normalized?.start]);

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
