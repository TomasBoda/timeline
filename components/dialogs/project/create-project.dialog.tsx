import { Model } from "@/api/model";
import { useProject } from "@/hooks/useProject";
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { toast } from "sonner";
import { ProjectDialog } from "./project.dialog";

interface CreateProjectDialogProps {
    user: Model.User;
}

export const CreateProjectDialog = ({ user }: CreateProjectDialogProps) => {
    const { getData } = useProject();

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

            toast.error("Error saving project", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        // eslint-disable-next-line react-hooks/immutability
        window.location.href = `/spreadsheet/${response.data[0].id}`;
    });

    return (
        <ProjectDialog.Content type="create" onConfirm={onConfirm}>
            <ProjectDialog.Header />
            <ProjectDialog.Inputs />
            <ProjectDialog.Footer />
        </ProjectDialog.Content>
    );
};
