import { Model } from "@/api/model";
import { getClientSupabase } from "@/utils/supabase/client";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import { Spinner } from "../ui/spinner";
import { X } from "lucide-react";

interface DeleteDialogProps {
    project: Model.Project;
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

            toast.error("Could not delete project", {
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
                    onClick={deleteProject}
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
