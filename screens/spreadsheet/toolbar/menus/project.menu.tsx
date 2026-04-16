import { Model } from "@/api/model";
import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import {
    CopyPlus,
    Lock,
    LockOpen,
    Settings2,
    Share2,
    Trash2,
} from "lucide-react";

interface ProjectMenuProps {
    user?: Model.User;
    project: Model.Project;
    datasets: Model.Dataset[];
}

export const ProjectMenu = ({ user, project }: ProjectMenuProps) => {
    const dialog = useDialog();
    const message = useMessage();

    const onRenameClick = () => {
        if (!user || user.id !== project.user_id) return;
        dialog.open(DIALOGS.PROJECT.UPDATE, { user, project });
    };

    const onDuplicateClick = () => {
        if (!user || user.id !== project.user_id) return;
        dialog.open(DIALOGS.PROJECT.DUPLICATE, { user, project });
    };

    const onVisibilityClick = () => {
        if (!user || user.id !== project.user_id) return;
        dialog.open(DIALOGS.PROJECT.UPDATE, { user, project });
    };

    const onCopyLinkClick = () => {
        navigator.clipboard.writeText(
            `${window.location.origin}/spreadsheet/${project.id}`,
        );

        message.show(MessageType.Success, "Link copied to clipboard");
    };

    const onDeleteClick = () => {
        dialog.open(DIALOGS.PROJECT.DELETE, {
            project,
            callback: () => {
                window.location.href = "/spreadsheet";
            },
        });
    };

    const onCloneClick = () => {
        if (!user || user.id === project.user_id) return;
        dialog.open(DIALOGS.PROJECT.CLONE, { user, project });
    };

    return (
        <Menubar className="h-auto border-none p-0! shadow-none">
            <MenubarMenu>
                <MenubarTrigger className="bg-muted! px-2.5 font-medium transition-all">
                    {project.title}
                </MenubarTrigger>

                {user ? (
                    <>
                        {user.id === project.user_id ? (
                            <MenubarContent>
                                <MenubarItem onClick={onRenameClick}>
                                    <Settings2 />
                                    Rename
                                </MenubarItem>

                                <MenubarItem onClick={onDuplicateClick}>
                                    <CopyPlus />
                                    Duplicate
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
                        ) : (
                            <MenubarContent>
                                <MenubarItem onClick={onCloneClick}>
                                    <CopyPlus />
                                    Clone
                                </MenubarItem>

                                <MenubarSeparator />

                                <MenubarItem
                                    onClick={onCopyLinkClick}
                                    disabled={!project.public}
                                >
                                    <Share2 />
                                    Share
                                </MenubarItem>
                            </MenubarContent>
                        )}
                    </>
                ) : (
                    <MenubarContent>
                        <MenubarItem
                            onClick={onCopyLinkClick}
                            disabled={!project.public}
                        >
                            <Share2 />
                            Share
                        </MenubarItem>
                    </MenubarContent>
                )}
            </MenubarMenu>
        </Menubar>
    );
};
