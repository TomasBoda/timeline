import { Api } from "@/api/api";
import { Model } from "@/api/model";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { ProjectDialog } from "./project.dialog";

interface DeleteProjectDialogProps {
    project: Model.Project;
}

export const DeleteProjectDialog = ({ project }: DeleteProjectDialogProps) => {
    const message = useMessage();

    const onConfirm = ProjectDialog.createConfirmFunction(async (props) => {
        props.loading.setValue(true);

        const response = await Api.Projects.deleteProject({ project });

        if (response.error) {
            props.loading.setValue(false);
            message.show(MessageType.Error, response.error);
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
