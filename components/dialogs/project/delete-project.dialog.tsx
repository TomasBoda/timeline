import { Model } from "@/api/model";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { getClientSupabase } from "@/utils/supabase/client";
import { ProjectDialog } from "./project.dialog";

interface DeleteProjectDialogProps {
    project: Model.Project;
}

export const DeleteProjectDialog = ({ project }: DeleteProjectDialogProps) => {
    const message = useMessage();

    const onConfirm = ProjectDialog.createConfirmFunction(async (props) => {
        props.loading.setValue(true);

        const supabase = getClientSupabase();

        const deleteProjectResponse = await supabase
            .from("projects")
            .delete()
            .eq("id", project.id);

        if (deleteProjectResponse.error) {
            props.loading.setValue(false);
            message.show(MessageType.Error, "Could not delete project");
            return;
        }

        const deleteDatasetsResponse = await supabase
            .from("datasets")
            .delete()
            .eq("project_id", project.id);

        if (deleteDatasetsResponse.error) {
            props.loading.setValue(false);
            message.show(MessageType.Error, "Could not delete datasets");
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
