import { Button } from "@/components/ui/button";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { useSheets } from "@/hooks/spreadsheet/useSheets";

interface DeleteSheetDialogProps {
    sheet: string;
    onClose?: () => void;
}

export const DeleteSheetDialog = ({
    sheet,
    onClose,
}: DeleteSheetDialogProps) => {
    const sheets = useSheets();
    const message = useMessage();

    const onDeleteClick = () => {
        const error = sheets.remove(sheet);

        if (error) {
            message.show(MessageType.Error, error);
            return;
        }

        onClose?.();
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Delete sheet</DialogTitle>

                <DialogDescription>
                    Do you really want to delete the sheet &quot;{sheet}&quot;?
                    All of its cells and graphs will be removed and formulas
                    referencing it will show an error.
                </DialogDescription>
            </DialogHeader>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>

                <Button onClick={onDeleteClick} className="rounded-full">
                    Delete
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
