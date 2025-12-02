import { Model } from "@/api/model";
import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { useDialog } from "@/hooks/useDialog";
import {
    ChevronRight,
    Lock,
    LockOpen,
    Settings2,
    Share2,
    Trash2,
} from "lucide-react";
import { toast } from "sonner";

interface ProjectMenuProps {
    user: Model.User;
    project: Model.Project;
}

export const ProjectMenu = ({ user, project }: ProjectMenuProps) => {
    const dialog = useDialog();

    const onRenameClick = () => {
        dialog.open("save-dialog", { user, project });
    };

    const onVisibilityClick = () => {
        dialog.open("save-dialog", { user, project });
    };

    const onCopyLinkClick = () => {
        navigator.clipboard.writeText(
            `${window.location.origin}/spreadsheet/${project.id}`,
        );

        toast.success("Link copied to clipboard");
    };

    const onDeleteClick = () => {
        dialog.open("delete-dialog", { project });
    };

    return (
        <>
            <ChevronRight className="size-4 opacity-25" />

            <MenubarMenu>
                <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                    {project.title}
                </MenubarTrigger>

                <MenubarContent>
                    <MenubarItem onClick={onRenameClick}>
                        <Settings2 />
                        Rename
                    </MenubarItem>

                    <MenubarItem onClick={onVisibilityClick}>
                        {project.public ? <LockOpen /> : <Lock />}
                        Visibility
                    </MenubarItem>

                    <MenubarSeparator />

                    <MenubarItem
                        onClick={onCopyLinkClick}
                        disabled={!project.public}
                    >
                        <Share2 />
                        Share
                    </MenubarItem>

                    <MenubarItem onClick={onDeleteClick}>
                        <Trash2 />
                        Delete
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
        </>
    );
};
