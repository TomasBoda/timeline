import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { SpreadsheetData } from "@/core/data";
import { SheetCellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { useEngine } from "@/hooks/engine/useEngine";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { useClipboard } from "@/hooks/spreadsheet/useClipboard";
import { useFormula } from "@/hooks/spreadsheet/useFormula";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import { Clipboard, Copy, RotateCcw } from "lucide-react";
import { useCallback } from "react";

export const EditMenu = () => {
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

    const onClearClick = useCallback(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) return;

        const startCellCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.start,
        );
        const endCellCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.end,
        );

        for (let ri = startCellCoords.ri; ri <= endCellCoords.ri; ri++) {
            for (let ci = startCellCoords.ci; ci <= endCellCoords.ci; ci++) {
                SpreadsheetData.update(
                    toSheetCellId(SpreadsheetUtils.cellCoordsToId({ ri, ci })),
                    {
                        formula: "",
                    },
                );
            }
        }
    }, [selection.normalized?.start, selection.normalized?.end, toSheetCellId]);

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Edit
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem onClick={onCopyClick}>
                    <Copy />
                    Copy
                    <MenubarShortcut>⌘C</MenubarShortcut>
                </MenubarItem>

                <MenubarItem onClick={onPasteClick}>
                    <Clipboard />
                    Paste
                    <MenubarShortcut>⌘V</MenubarShortcut>
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem onClick={onClearClick}>
                    <RotateCcw />
                    Clear
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};
