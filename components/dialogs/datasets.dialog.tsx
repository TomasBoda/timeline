import { Model } from "@/api/model";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useDialog } from "@/hooks/useDialog";
import { Database, Plus, Trash2 } from "lucide-react";
import { Hint } from "../hint.component";
import { List } from "../list.component";
import { Button } from "../ui/button";
import {
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "../ui/empty";

interface DatasetsDialogProps {
    user: Model.User;
    project: Model.Project;
    datasets: Model.Dataset[];
    onClose?: () => void;
}

export const DatasetsDialog = ({
    user,
    project,
    datasets,
    onClose,
}: DatasetsDialogProps) => {
    const dialog = useDialog();

    const onNewDatasetClick = () => {
        onClose?.();

        setTimeout(() => {
            dialog.open("new-dataset-dialog", {
                user,
                project,
            });
        }, 250);
    };

    const onDeleteDatasetClick = async (dataset: Model.Dataset) => {
        onClose?.();

        setTimeout(() => {
            dialog.open("delete-dataset-dialog", { dataset });
        }, 250);
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle className="flex flex-row items-center gap-2">
                    <Database
                        className="size-5"
                        color="var(--selection-border)"
                    />
                    Datasets
                </DialogTitle>

                <DialogDescription>
                    Use your own datasets in your spreadsheets.
                </DialogDescription>
            </DialogHeader>

            <div className="w-full">
                {datasets.length !== 0 ? (
                    <Table className="cursor-default">
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Key</TableHead>
                                <TableHead className="text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            <List
                                items={datasets}
                                render={(dataset) => (
                                    <TableRow key={dataset.id}>
                                        <TableCell className="font-medium">
                                            {dataset.title}
                                        </TableCell>

                                        <TableCell>{dataset.key}</TableCell>

                                        <TableCell>
                                            <div className="flex flex-row justify-end gap-1">
                                                <Hint label="Delete">
                                                    <Button
                                                        variant="outline"
                                                        size="icon-sm"
                                                        onClick={() =>
                                                            onDeleteDatasetClick(
                                                                dataset,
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
                ) : (
                    <Empty className="bg-sidebar cursor-default border border-solid py-8! transition-colors">
                        <EmptyHeader>
                            <EmptyMedia variant="icon" className="border">
                                <Database />
                            </EmptyMedia>
                            <EmptyTitle>No datasets</EmptyTitle>
                            <EmptyDescription>
                                There are no datasets in your spreadsheet yet.
                            </EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                )}

                <Button
                    variant="outline"
                    className="mt-2 w-full"
                    onClick={onNewDatasetClick}
                >
                    <Plus />
                    New dataset
                </Button>
            </div>
        </DialogContent>
    );
};
