"use client";

import { Hint } from "@/components/hint.component";
import { List } from "@/components/list.component";
import { Button } from "@/components/ui/button";
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { useEngine } from "@/hooks/engine/useEngine";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { useStepper } from "@/hooks/engine/useStepper";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { useFormula } from "@/hooks/spreadsheet/useFormula";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import { useSheets } from "@/hooks/spreadsheet/useSheets";
import { cn } from "@/utils/utils";
import { PencilLine, Plus, Trash2 } from "lucide-react";

interface SheetTabProps {
    sheet: string;
    isActive: boolean;
    canDelete: boolean;
    onSelect: (sheet: string) => void;
}

/**
 * Renders a single sheet tab with a context menu (rename, delete)
 * @param sheet name of the sheet
 * @param isActive whether the sheet is currently active
 * @param canDelete whether the sheet can be deleted (spreadsheet must keep at least one sheet)
 * @param onSelect callback triggered when the sheet is selected
 */
const SheetTab = ({ sheet, isActive, canDelete, onSelect }: SheetTabProps) => {
    const dialog = useDialog();

    const onRenameClick = () => {
        dialog.open(DIALOGS.SHEETS.RENAME, { sheet });
    };

    const onDeleteClick = () => {
        dialog.open(DIALOGS.SHEETS.DELETE, { sheet });
    };

    // menu items are selected on pointer up, this prevents releasing the right mouse button
    // (that opened the context menu) from selecting the item under the cursor
    const onItemPointerUp = (event: React.PointerEvent) => {
        if (event.button !== 0) event.preventDefault();
    };

    return (
        <ContextMenu>
            <ContextMenuTrigger asChild>
                <div
                    // mouse down is used so that the edited cell is built before the formula input loses focus
                    onMouseDown={(event) => {
                        if (event.button === 0) onSelect(sheet);
                    }}
                    onDoubleClick={onRenameClick}
                    className={cn(
                        "flex h-full max-w-[200px] shrink-0 cursor-pointer items-center border-r px-4 text-sm whitespace-nowrap transition-colors select-none",
                        isActive
                            ? "bg-background text-primary"
                            : "text-muted-foreground hover:bg-muted",
                    )}
                >
                    <span className={cn("truncate transition-colors", isActive && "text-primary")}>{sheet}</span>
                </div>
            </ContextMenuTrigger>

            <ContextMenuContent>
                <ContextMenuItem
                    onClick={onRenameClick}
                    onPointerUp={onItemPointerUp}
                >
                    <PencilLine />
                    Rename
                </ContextMenuItem>

                <ContextMenuItem
                    onClick={onDeleteClick}
                    onPointerUp={onItemPointerUp}
                    disabled={!canDelete}
                >
                    <Trash2 />
                    Delete
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    );
};

/**
 * Component that renders the sheet tab bar below the spreadsheet grid
 * (switching, creating, renaming and deleting sheets)
 */
export const SheetTabs = () => {
    const sheets = useSheets();
    const spreadsheet = useSpreadsheet();
    const engine = useEngine();
    const formula = useFormula();
    const selection = useSelection();
    const stepper = useStepper();
    const message = useMessage();

    /** Builds the edited cell (if any) so that no changes are lost when switching sheets */
    const buildEditedCell = () => {
        if (!formula.isFocused || !selection.selectedCell) return;
        engine.build([spreadsheet.toSheetCellId(selection.selectedCell)]);
    };

    const onSelect = (sheet: string) => {
        if (sheet === sheets.activeSheet) return;
        buildEditedCell();
        sheets.setActiveSheet(sheet);
    };

    const onCreateClick = () => {
        const error = sheets.create();
        if (error) message.show(MessageType.Error, error);
    };

    return (
        <div className="bg-sidebar flex h-9 w-full shrink-0 flex-row items-stretch border-t">
            <div className="flex shrink-0 items-center border-r px-1">
                <Hint label="New sheet">
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onMouseDown={buildEditedCell}
                        onClick={onCreateClick}
                        disabled={stepper.isPlaying}
                    >
                        <Plus />
                    </Button>
                </Hint>
            </div>

            <div className="flex min-w-0 flex-1 flex-row overflow-x-auto">
                <List
                    items={sheets.sheets}
                    render={(sheet) => (
                        <SheetTab
                            key={sheet}
                            sheet={sheet}
                            isActive={sheet === sheets.activeSheet}
                            canDelete={sheets.sheets.length > 1}
                            onSelect={onSelect}
                        />
                    )}
                />
            </div>
        </div>
    );
};
