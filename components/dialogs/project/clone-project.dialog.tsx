import { Model } from "@/api/model";
import { DATASETS } from "@/engine/datasets";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { useProject } from "@/hooks/useProject";
import { getClientSupabase } from "@/utils/supabase/client";
import { ProjectDialog } from "./project.dialog";

interface CloneProjectDialogProps {
    user: Model.User;
    project: Model.Project;
}

export const CloneProjectDialog = ({
    user,
    project,
}: CloneProjectDialogProps) => {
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
            .insert({
                user_id: user.id,
                title: props.title.trim(),
                description: props.description.trim(),
                public: props.isPublic,
                data: getData(),
            })
            .select()
            .overrideTypes<Model.Project[]>();

        if (response.error || !response.data || response.data.length !== 1) {
            props.loading.setValue(false);
            message.show(MessageType.Error, "Error cloning project");
            return;
        }

        const createDatasetsRequest = await supabase.from("datasets").insert(
            Array.from(DATASETS.values()).map((dataset) => ({
                project_id: response.data[0].id,
                title: dataset.title,
                key: dataset.key,
                data: dataset.data,
            })),
        );

        if (createDatasetsRequest.error) {
            props.loading.setValue(false);
            message.show(MessageType.Error, "Error cloning datasets");
            return;
        }

        // eslint-disable-next-line react-hooks/immutability
        window.location.href = `/spreadsheet/${response.data[0].id}`;
    });

    return (
        <ProjectDialog.Content
            type="clone"
            onConfirm={onConfirm}
            {...defaultValues}
        >
            <ProjectDialog.Header />
            <ProjectDialog.Inputs />
            <ProjectDialog.Footer />
        </ProjectDialog.Content>
    );
};
