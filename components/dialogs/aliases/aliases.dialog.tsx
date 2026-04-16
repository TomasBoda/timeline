import { Hint } from "@/components/hint.component";
import { List } from "@/components/list.component";
import { Button } from "@/components/ui/button";
import {
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { useAliases } from "@/hooks/spreadsheet/useAliases";
import { AtSign, Database, Plus, Trash2 } from "lucide-react";

interface AliasesDialogProps {
    onClose?: () => void;
}

export const AliasesDialog = ({ onClose }: AliasesDialogProps) => {
    const dialog = useDialog();
    const aliases = useAliases();

    const onNewAliasClick = () => {
        onClose?.();

        setTimeout(() => {
            dialog.open(DIALOGS.ALIASES.NEW);
        }, 250);
    };

    const onDeleteAliasClick = async (alias: string) => {
        aliases.remove(alias);
    };

    const aliasList = Array.from(aliases.aliases.entries()).map(
        ([alias, cellId]) => ({
            alias,
            cellId,
        }),
    );

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle className="flex flex-row items-center gap-2">
                    <AtSign
                        className="size-5"
                        color="var(--selection-border)"
                    />
                    Aliases
                </DialogTitle>

                <DialogDescription>
                    Manage your spreadsheet cell aliases.
                </DialogDescription>
            </DialogHeader>

            <div className="w-full">
                {aliasList.length !== 0 ? (
                    <div className="max-h-[300px] overflow-y-auto">
                        <Table className="cursor-default">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Cell</TableHead>
                                    <TableHead>Alias</TableHead>
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                <List
                                    items={aliasList}
                                    render={(alias) => (
                                        <TableRow key={alias.alias}>
                                            <TableCell className="font-medium">
                                                {alias.cellId}
                                            </TableCell>

                                            <TableCell>{alias.alias}</TableCell>

                                            <TableCell>
                                                <div className="flex flex-row justify-end gap-1">
                                                    <Hint label="Delete">
                                                        <Button
                                                            variant="outline"
                                                            size="icon-sm"
                                                            onClick={() =>
                                                                onDeleteAliasClick(
                                                                    alias.alias,
                                                                )
                                                            }
                                                        >
                                                            <Trash2 />
                                                        </Button>
                                                    </Hint>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                />
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <Empty className="bg-sidebar cursor-default border border-solid py-8! transition-colors">
                        <EmptyHeader>
                            <EmptyMedia variant="icon" className="border">
                                <Database />
                            </EmptyMedia>
                            <EmptyTitle>No aliases</EmptyTitle>
                            <EmptyDescription>
                                There are no aliases in your spreadsheet yet.
                            </EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                )}

                <Button
                    variant="outline"
                    className="mt-2 w-full"
                    onClick={onNewAliasClick}
                >
                    <Plus />
                    New alias
                </Button>
            </div>
        </DialogContent>
    );
};
