import { Model } from "@/api/model";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { useProject } from "@/hooks/useProject";
import { getClientSupabase } from "@/utils/supabase/client";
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
        props.loading.setValue(true);

        const supabase = getClientSupabase();

        const response = await supabase
            .from("projects")
            .update({
                user_id: user.id,
                title: props.title.trim(),
                description: props.description.trim(),
                public: props.isPublic,
                data: getData(),
            })
            .eq("id", project.id);

        if (response.error) {
            props.loading.setValue(false);
            message.show(MessageType.Error, "Error updating project");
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
