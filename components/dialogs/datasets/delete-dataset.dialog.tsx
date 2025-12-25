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
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface DeleteDatasetDialogProps {
    dataset: Model.Dataset;
}

export const DeleteDatasetDialog = ({ dataset }: DeleteDatasetDialogProps) => {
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

            toast.error("Could not delete dataset", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });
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
