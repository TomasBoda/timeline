import { ClientApi } from "@/api/api.client";
import { Model } from "@/api/model";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { ProjectDialog } from "./project.dialog";

interface DeleteProjectDialogProps {
    project: Model.ProjectPartial;
    callback?: () => void;
}

export const DeleteProjectDialog = ({
    project,
    callback,
}: DeleteProjectDialogProps) => {
    const message = useMessage();

    const onConfirm = ProjectDialog.createConfirmFunction(async (props) => {
        props.loading.setValue(true);

        const response = await ClientApi.Projects.deleteProject({ project });

        if (response.error) {
            props.loading.setValue(false);
            message.show(MessageType.Error, response.error);
            return;
        }

        callback?.();
    });

    return (
        <ProjectDialog.Content type="delete" onConfirm={onConfirm}>
            <ProjectDialog.Header />
            <ProjectDialog.Footer />
        </ProjectDialog.Content>
    );
};
