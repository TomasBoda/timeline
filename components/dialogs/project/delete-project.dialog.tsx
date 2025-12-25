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

interface DeleteProjectDialogProps {
    project: Model.Project;
}

export const DeleteProjectDialog = ({ project }: DeleteProjectDialogProps) => {
    const [loading, setLoading] = useState(false);

    const onDeleteClick = async () => {
        setLoading(true);

        const supabase = getClientSupabase();

        const deleteProjectResponse = await supabase
            .from("projects")
            .delete()
            .eq("id", project.id);

        if (deleteProjectResponse.error) {
            setLoading(false);

            toast.error("Could not delete project", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        const deleteDatasetsResponse = await supabase
            .from("datasets")
            .delete()
            .eq("project_id", project.id);

        if (deleteDatasetsResponse.error) {
            setLoading(false);

            toast.error("Could not delete datasets", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        window.location.href = "/spreadsheet";
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Delete project</DialogTitle>

                <DialogDescription>
                    Do you really want to delete this project?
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
