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
import { useAliases } from "@/hooks/spreadsheet/useAliases";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { useState } from "react";

interface NewAliasDialogProps {
    onClose?: () => void;
}

export const NewAliasDialog = ({ onClose }: NewAliasDialogProps) => {
    const aliases = useAliases();
    const selection = useSelection();

    const [cellId, setCellId] = useState<string>(
        selection.selection?.start ?? "",
    );
    const [alias, setAlias] = useState<string>("");

    const isCreateButtonDisabled = cellId.trim() === "" || alias.trim() === "";

    const onCreateClick = () => {
        aliases.create(alias.trim(), cellId.trim() as CellId);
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
                            ID of the spreadsheet cell to reference.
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
