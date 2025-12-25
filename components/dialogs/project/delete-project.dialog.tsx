import { Model } from "@/api/model";
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { toast } from "sonner";
import { ProjectDialog } from "./project.dialog";

interface DeleteProjectDialogProps {
    project: Model.Project;
}

export const DeleteProjectDialog = ({ project }: DeleteProjectDialogProps) => {
    const onConfirm = ProjectDialog.createConfirmFunction(async (props) => {
        props.loading.setValue(true);

        const supabase = getClientSupabase();

        const deleteProjectResponse = await supabase
            .from("projects")
            .delete()
            .eq("id", project.id);

        if (deleteProjectResponse.error) {
            props.loading.setValue(false);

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
            props.loading.setValue(false);

            toast.error("Could not delete datasets", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        // eslint-disable-next-line react-hooks/immutability
        window.location.href = "/spreadsheet";
    });

    return (
        <ProjectDialog.Content type="delete" onConfirm={onConfirm}>
            <ProjectDialog.Header />
            <ProjectDialog.Footer />
        </ProjectDialog.Content>
    );
};
