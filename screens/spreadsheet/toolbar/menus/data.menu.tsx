import { Model } from "@/api/model";
import { MenubarMenu, MenubarTrigger } from "@/components/ui/menubar";
import { useDialog } from "@/hooks/useDialog";

interface DataMenuProps {
    user?: Model.User;
    project: Model.Project;
    datasets: Model.Dataset[];
}

export const DataMenu = ({ user, project, datasets }: DataMenuProps) => {
    const dialog = useDialog();

    const onDatasetsClick = () => {
        dialog.open("datasets-dialog", { user, project, datasets });
    };

    return (
        <MenubarMenu>
            <MenubarTrigger
                className="hover:bg-muted font-normal transition-all"
                onClick={onDatasetsClick}
            >
                Data
            </MenubarTrigger>
        </MenubarMenu>
    );
};
