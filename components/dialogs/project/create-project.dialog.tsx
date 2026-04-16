import { ClientApi } from "@/api/api.client";
import { Model } from "@/api/model";
import { useProject } from "@/hooks/spreadsheet/useProject";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { ProjectDialog } from "./project.dialog";

interface CreateProjectDialogProps {
    user: Model.User;
}

export const CreateProjectDialog = ({ user }: CreateProjectDialogProps) => {
    const message = useMessage();
    const { getData } = useProject();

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

        const response = await ClientApi.Projects.createProject({
            user,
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
        window.location.href = `/spreadsheet/${response.data!.id}`;
    });

    return (
        <ProjectDialog.Content type="create" onConfirm={onConfirm}>
            <ProjectDialog.Header />
            <ProjectDialog.Inputs />
            <ProjectDialog.Footer />
        </ProjectDialog.Content>
    );
};
