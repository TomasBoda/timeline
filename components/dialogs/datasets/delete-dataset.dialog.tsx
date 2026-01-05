import { Model } from "@/api/model";
import { Button } from "@/components/ui/button";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface DeleteDatasetDialogProps {
    dataset: Model.Dataset;
}

export const DeleteDatasetDialog = ({ dataset }: DeleteDatasetDialogProps) => {
    const message = useMessage();

    const [loading, setLoading] = useState(false);

    const onDeleteClick = async () => {
        setLoading(true);
        const supabase = getClientSupabase();
        const response = await supabase
            .from("datasets")
            .delete()
            .eq("id", dataset.id);

        if (response.error) {
            setLoading(false);
            message.show(MessageType.Error, "Could not delete dataset");
            return;
        }

        window.location.reload();
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Delete dataset</DialogTitle>

                <DialogDescription>
                    Do you really want to delete this dataset?
                </DialogDescription>
            </DialogHeader>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>

                <Button
                    onClick={onDeleteClick}
                    disabled={loading}
                    className="rounded-full"
                >
                    {loading && <Spinner />}
                    Delete
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
