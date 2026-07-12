import { Model } from "@/api/model";
import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { Download, Plus, Save, Settings, Upload } from "lucide-react";

interface FileMenuProps {
    user?: Model.User;
    project?: Model.Project;
}

export const FileMenu = ({ user, project }: FileMenuProps) => {
    const dialog = useDialog();

    const onSaveClick = () => {
        if (!user) return;

        if (project) {
            if (project.user_id === user.id) {
                dialog.open(DIALOGS.PROJECT.UPDATE, { user, project });
            } else {
                dialog.open(DIALOGS.PROJECT.CLONE, { user, project });
            }
        } else {
            dialog.open(DIALOGS.PROJECT.CREATE, { user });
        }
    };

    const onImportClick = () => {
        dialog.open(DIALOGS.IMPORT);
    };

    const onExportClick = () => {
        dialog.open(DIALOGS.EXPORT);
    };

    const onSettingsClick = () => {
        if (!user) return;
        dialog.open(DIALOGS.SETTINGS, { user });
    };

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted font-normal transition-all">
                File
            </MenubarTrigger>

            <MenubarContent>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/spreadsheet">
                    <MenubarItem>
                        <Plus />
                        New
                    </MenubarItem>
                </a>

                {user && (
                    <MenubarItem onClick={onSaveClick}>
                        <Save />
                        Save
                        <MenubarShortcut>⌘S</MenubarShortcut>
                    </MenubarItem>
                )}

                <MenubarSeparator />

                <MenubarItem onClick={onImportClick}>
                    <Download />
                    Import
                </MenubarItem>

                <MenubarItem onClick={onExportClick}>
                    <Upload />
                    Export
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem onClick={onSettingsClick} disabled={!user}>
                    <Settings />
                    Settings
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};
