import { ClientApi } from "@/api/api.client";
import { Model } from "@/api/model";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { useProject } from "@/hooks/spreadsheet/useProject";
import { ProjectDialog } from "./project.dialog";

interface UpdateProjectDialogProps {
    user: Model.User;
    project: Model.Project;
}

export const UpdateProjectDialog = ({
    user,
    project,
}: UpdateProjectDialogProps) => {
    const message = useMessage();
    const { getData } = useProject();

    const defaultValues = {
        defaultTitle: project.title,
        defaultDescription: project.description,
        defaultIsPublic: project.public,
    };

    const onConfirm = ProjectDialog.createConfirmFunction(async (props) => {
        const title = props.title.trim();
        const description = props.description.trim();
        const isPublic = props.isPublic;
        const data = getData();

        if (title === "") {
            message.show(MessageType.Error, "Title cannot be empty");
            return;
        }

        if (description === "") {
            message.show(MessageType.Error, "Description cannot be empty");
            return;
        }

        props.loading.setValue(true);

        const response = await ClientApi.Projects.updateProject({
            user,
            project,
            title,
            description,
            isPublic,
            data,
        });

        if (response.error) {
            props.loading.setValue(false);
            message.show(MessageType.Error, response.error);
            return;
        }

        // eslint-disable-next-line react-hooks/immutability
        window.location.href = `/spreadsheet/${project.id}`;
    });

    return (
        <ProjectDialog.Content
            type="update"
            onConfirm={onConfirm}
            {...defaultValues}
        >
            <ProjectDialog.Header />
            <ProjectDialog.Inputs />
            <ProjectDialog.Footer />
        </ProjectDialog.Content>
    );
};
