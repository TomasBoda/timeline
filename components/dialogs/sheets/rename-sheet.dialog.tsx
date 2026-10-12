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
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useSheets } from "@/hooks/spreadsheet/useSheets";
import { useState } from "react";

interface RenameSheetDialogProps {
    sheet: string;
    onClose?: () => void;
}

export const RenameSheetDialog = ({
    sheet,
    onClose,
}: RenameSheetDialogProps) => {
    const sheets = useSheets();

    const [name, setName] = useState<string>(sheet);
    const [error, setError] = useState<string>();

    const onRenameClick = () => {
        const renameError = sheets.rename(sheet, name);

        if (renameError) {
            setError(renameError);
            return;
        }

        onClose?.();
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Rename sheet</DialogTitle>

                <DialogDescription>
                    Formulas, aliases and graphs referencing the sheet are
                    updated automatically.
                </DialogDescription>
            </DialogHeader>

            <FieldGroup className="gap-3">
                <Field className="gap-2">
                    <FieldLabel>Name</FieldLabel>
                    <FieldDescription>
                        Reference cells of the sheet using &quot;{name.trim()}
                        &quot;!A1.
                    </FieldDescription>

                    <Input
                        type="text"
                        placeholder="Sheet name"
                        value={name}
                        autoFocus
                        onChange={(e) => {
                            setName(e.target.value);
                            setError(undefined);
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") onRenameClick();
                        }}
                    />

                    {error && <FieldError>{error}</FieldError>}
                </Field>
            </FieldGroup>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>

                <Button
                    onClick={onRenameClick}
                    className="rounded-full"
                    disabled={name.trim() === ""}
                >
                    Rename
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
