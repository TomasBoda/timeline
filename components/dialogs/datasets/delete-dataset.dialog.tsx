import { ClientApi } from "@/api/api.client";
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
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { useState } from "react";

interface DeleteDatasetDialogProps {
    dataset: Model.Dataset;
}

export const DeleteDatasetDialog = ({ dataset }: DeleteDatasetDialogProps) => {
    const message = useMessage();

    const [loading, setLoading] = useState(false);

    const onDeleteClick = async () => {
        setLoading(true);

        const response = await ClientApi.Datasets.deleteDataset({ dataset });

        if (response.error) {
            setLoading(false);
            message.show(MessageType.Error, response.error);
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
                    className="rounded-full"
                    disabled={loading}
                >
                    {loading && <Spinner />}
                    Delete
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
