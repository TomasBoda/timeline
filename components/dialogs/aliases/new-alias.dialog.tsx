import { Button } from "@/components/ui/button";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SheetCellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { useAliases } from "@/hooks/spreadsheet/useAliases";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import { useMemo, useState } from "react";

interface NewAliasDialogProps {
    onClose?: () => void;
}

export const NewAliasDialog = ({ onClose }: NewAliasDialogProps) => {
    const aliases = useAliases();
    const selection = useSelection();
    const { activeSheet, sheets } = useSpreadsheet();

    const [cellId, setCellId] = useState<string>(
        selection.selection?.start ?? "",
    );
    const [alias, setAlias] = useState<string>("");

    // resolves the entered cell (A1, Sheet2!A1, "Sheet Name"!A1) into a sheet-qualified cell ID
    const sheetCellId = useMemo(() => {
        const references = SpreadsheetUtils.getCellReferences(
            cellId.trim(),
            activeSheet,
            sheets,
        );

        if (references.length !== 1 || references[0].includes(":")) {
            return undefined;
        }

        const { sheet } = SpreadsheetUtils.parseSheetCellId(references[0]);
        if (!sheet || !sheets.includes(sheet)) return undefined;

        return references[0] as SheetCellId;
    }, [cellId, activeSheet, sheets]);

    const isCreateButtonDisabled = !sheetCellId || alias.trim() === "";

    const onCreateClick = () => {
        if (!sheetCellId) return;
        aliases.create(alias.trim(), sheetCellId);
        onClose?.();
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle className="flex flex-row items-center gap-2">
                    New alias
                </DialogTitle>

                <DialogDescription>
                    Create a new alias for a spreadsheet cell.
                </DialogDescription>
            </DialogHeader>

            <div className="mb-3 w-full">
                <FieldGroup className="gap-3">
                    <Field className="gap-2">
                        <FieldLabel>Cell ID</FieldLabel>
                        <FieldDescription>
                            ID of the spreadsheet cell to reference (e.g. A1 or
                            &quot;Sheet Name&quot;!A1 for other sheets).
                        </FieldDescription>

                        <Input
                            type="text"
                            placeholder="Cell ID"
                            value={cellId}
                            onChange={(e) => setCellId(e.target.value)}
                        />
                    </Field>

                    <Field className="gap-2">
                        <FieldLabel>Alias</FieldLabel>
                        <FieldDescription>
                            Identifier of the cell alias.
                        </FieldDescription>

                        <Input
                            type="text"
                            placeholder="Alias"
                            value={alias}
                            onChange={(e) => setAlias(e.target.value)}
                        />
                    </Field>
                </FieldGroup>
            </div>

            <DialogFooter>
                <Button
                    variant="default"
                    className="rounded-full"
                    disabled={isCreateButtonDisabled}
                    onClick={onCreateClick}
                >
                    Create
                </Button>

                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>
            </DialogFooter>
        </DialogContent>
    );
};
