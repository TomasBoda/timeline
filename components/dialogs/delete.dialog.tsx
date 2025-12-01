import { getClientSupabase } from "@/utils/supabase/client";
import { useState } from "react";
import { Button } from "../ui/button";
import {
    DialogClose,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import { Spinner } from "../ui/spinner";
import { Model } from "@/api/model";
import { toast } from "sonner";

interface DeleteDialogProps {
    project: Model.Project;
    onClose: () => void;
}

export const DeleteDialog = ({ project }: DeleteDialogProps) => {
    const [loading, setLoading] = useState(false);

    const deleteProject = async () => {
        setLoading(true);
        const supabase = getClientSupabase();
        const response = await supabase
            .from("projects")
            .delete()
            .eq("id", project.id);

        if (response.error) {
            setLoading(false);
            toast.error("Could not delete project");
            return;
        }

        window.location.href = "/spreadsheet";
    };

    return (
        <>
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
                    onClick={deleteProject}
                    disabled={loading}
                    className="rounded-full"
                >
                    {loading && <Spinner />}
                    Delete
                </Button>
            </DialogFooter>
        </>
    );
};
