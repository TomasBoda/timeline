import { Model } from "@/api/model";
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { toast } from "sonner";
import { ProjectDialog } from "./project.dialog";

interface DuplicateProjectDialogProps {
    user: Model.User;
    project: Model.Project;
    datasets: Model.Dataset[];
}

export const DuplicateProjectDialog = ({
    user,
    project,
    datasets,
}: DuplicateProjectDialogProps) => {
    const defaultValues = {
        defaultTitle: project.title,
        defaultDescription: project.description,
        defaultIsPublic: project.public,
    };

    const onConfirm = ProjectDialog.createConfirmFunction(async (props) => {
        props.loading.setValue(true);

        const supabase = getClientSupabase();

        const duplicateProjectRequest = await supabase
            .from("projects")
            .insert({
                user_id: user.id,
                title: props.title.trim(),
                description: props.description.trim(),
                public: props.isPublic,
                data: project.data,
            })
            .select()
            .overrideTypes<Model.Project[]>();

        if (
            duplicateProjectRequest.error ||
            !duplicateProjectRequest.data ||
            duplicateProjectRequest.data.length !== 1
        ) {
            props.loading.setValue(false);

            toast.error("Error duplicating project", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        const duplicatedProject = duplicateProjectRequest.data[0];

        const duplicateDatasetsRequest = await supabase.from("datasets").insert(
            datasets.map((dataset) => ({
                project_id: duplicatedProject.id,
                title: dataset.title,
                key: dataset.key,
                data: dataset.data,
            })),
        );

        if (duplicateDatasetsRequest.error) {
            props.loading.setValue(false);

            toast.error("Error duplicating datasets", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        // eslint-disable-next-line react-hooks/immutability
        window.location.href = `/spreadsheet/${duplicatedProject.id}`;
    });

    return (
        <ProjectDialog.Content
            type="duplicate"
            onConfirm={onConfirm}
            {...defaultValues}
        >
            <ProjectDialog.Header />
            <ProjectDialog.Inputs />
            <ProjectDialog.Footer />
        </ProjectDialog.Content>
    );
};
