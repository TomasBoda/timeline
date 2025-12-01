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
import { Download, Plus, Save, Upload } from "lucide-react";

interface FileMenuProps {
    user?: Model.User;
    project?: Model.Project;
}

export const FileMenu = ({ user, project }: FileMenuProps) => {
    const dialog = useDialog();

    const onSaveClick = () => {
        dialog.open("save-dialog", { user, project });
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
                        <MenubarShortcut>⌘B</MenubarShortcut>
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

                <MenubarItem>
                    <Download />
                    Import
                    <MenubarShortcut>⌘I</MenubarShortcut>
                </MenubarItem>

                <MenubarItem>
                    <Upload />
                    Export
                    <MenubarShortcut>⌘E</MenubarShortcut>
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};
