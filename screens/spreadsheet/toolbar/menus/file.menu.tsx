import { Model } from "@/api/model";
import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { useDialog } from "@/hooks/useDialog";
import { Download, Plus, Save, Settings, Upload } from "lucide-react";

interface FileMenuProps {
    user?: Model.User;
    project?: Model.Project;
}

export const FileMenu = ({ user, project }: FileMenuProps) => {
    const dialog = useDialog();

    const onSaveClick = () => {
        if (!user) return;
        dialog.open("save-dialog", { user, project });
    };

    const onImportClick = () => {
        dialog.open("import-dialog");
    };

    const onExportClick = () => {
        dialog.open("export-dialog");
    };

    const onSettingsClick = () => {
        dialog.open("settings-dialog", { user });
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
                    <MenubarShortcut>⌘I</MenubarShortcut>
                </MenubarItem>

                <MenubarItem onClick={onExportClick}>
                    <Upload />
                    Export
                    <MenubarShortcut>⌘E</MenubarShortcut>
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem onClick={onSettingsClick}>
                    <Settings />
                    Settings
                    <MenubarShortcut>⌘I</MenubarShortcut>
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};
