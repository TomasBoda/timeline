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
import { useLambdas } from "@/hooks/spreadsheet/useLambdas";
import { Database, Parentheses, Plus, Trash2 } from "lucide-react";

interface LambdasDialogProps {
    onClose?: () => void;
}

export const LambdasDialog = ({ onClose }: LambdasDialogProps) => {
    const dialog = useDialog();
    const lambdas = useLambdas();

    const onNewLambdaClick = () => {
        onClose?.();

        setTimeout(() => {
            dialog.open(DIALOGS.LAMBDAS.NEW);
        }, 250);
    };

    const onDeleteLambdaClick = async (lambda: string) => {
        lambdas.remove(lambda);
    };

    const lambdasList = Array.from(lambdas.lambdas.entries()).map(
        ([identifier, lambda]) => ({ ...lambda }),
    );

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle className="flex flex-row items-center gap-2">
                    <Parentheses
                        className="size-5"
                        color="var(--selection-border)"
                    />
                    Lambdas
                </DialogTitle>

                <DialogDescription>
                    Manage your spreadsheet lambdas.
                </DialogDescription>
            </DialogHeader>

            <div className="w-full">
                {lambdasList.length !== 0 ? (
                    <div className="max-h-[300px] overflow-y-auto">
                        <Table className="cursor-default">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Identifier</TableHead>
                                    <TableHead>Arguments</TableHead>
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                <List
                                    items={lambdasList}
                                    render={(lambda) => (
                                        <TableRow key={lambda.identifier}>
                                            <TableCell className="font-medium">
                                                {lambda.identifier}
                                            </TableCell>

                                            <TableCell>
                                                {lambda.args.join(", ")}
                                            </TableCell>

                                            <TableCell>
                                                <div className="flex flex-row justify-end gap-1">
                                                    <Hint label="Delete">
                                                        <Button
                                                            variant="outline"
                                                            size="icon-sm"
                                                            onClick={() =>
                                                                onDeleteLambdaClick(
                                                                    lambda.identifier,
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
                            <EmptyTitle>No lambdas</EmptyTitle>
                            <EmptyDescription>
                                There are no lambdas in your spreadsheet yet.
                            </EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                )}

                <Button
                    variant="outline"
                    className="mt-2 w-full"
                    onClick={onNewLambdaClick}
                >
                    <Plus />
                    New lambda
                </Button>
            </div>
        </DialogContent>
    );
};
