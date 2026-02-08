import { Model } from "@/api/model";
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
import { DIALOGS, useDialog } from "@/hooks/useDialog";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { Database, Download, Plus, Trash2 } from "lucide-react";
import Papa from "papaparse";
import { useEffect } from "react";

interface DatasetsDialogProps {
    user?: Model.User;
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
    const message = useMessage();

    useEffect(() => {
        console.log("log:", datasets);
    }, [datasets]);

    const loadFromDevice = (
        callback: (filename: string, data: string) => void,
    ) => {
        const file = document.createElement("input");
        file.type = "file";
        file.accept = ".csv";
        file.multiple = false;

        file.addEventListener("change", (e: Event) => {
            const selectedFile = (e.target as HTMLInputElement).files?.[0];
            if (!selectedFile) return;

            const filename = selectedFile.name;

            const reader = new FileReader();

            reader.onload = (event) => {
                try {
                    const text = (event.target?.result as string).trim();
                    callback(filename, text);
                } catch (error) {
                    console.error("Failed to parse JSON file:", error);
                }
            };

            reader.onerror = () => {
                console.error("Failed to read file");
            };

            reader.readAsText(selectedFile);
        });

        file.click();
    };

    const onUploadClick = () => {
        if (!user || user.id !== project.user_id) return;

        loadFromDevice((filename, data) => {
            const result = Papa.parse(data);
            const values = result.data as string[][];

            if (values.length <= 2) {
                message.show(MessageType.Error, "No data found in the file");
                return;
            }

            onClose?.();

            setTimeout(() => {
                dialog.open(DIALOGS.DATASETS.NEW, {
                    user,
                    project,
                    filename,
                    data: values,
                });
            }, 250);
        });
    };

    const download = (filename: string, data: Model.DatasetData) => {
        const csv = Papa.unparse(data);

        const blob = new Blob([csv], {
            type: "text/csv",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename.trim();
        a.click();
    };

    const onDownloadClick = async (dataset: Model.Dataset) => {
        download(dataset.key, dataset.data);
    };

    const onDeleteClick = async (dataset: Model.Dataset) => {
        onClose?.();

        setTimeout(() => {
            dialog.open(DIALOGS.DATASETS.DELETE, { dataset });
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
                                                <Hint label="Download">
                                                    <Button
                                                        variant="outline"
                                                        size="icon-sm"
                                                        onClick={() =>
                                                            onDownloadClick(
                                                                dataset,
                                                            )
                                                        }
                                                    >
                                                        <Download />
                                                    </Button>
                                                </Hint>

                                                <Hint label="Delete">
                                                    <Button
                                                        variant="outline"
                                                        size="icon-sm"
                                                        onClick={() =>
                                                            onDeleteClick(
                                                                dataset,
                                                            )
                                                        }
                                                        disabled={
                                                            !user ||
                                                            user.id !==
                                                                project.user_id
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
                    onClick={onUploadClick}
                    disabled={!user || user.id !== project.user_id}
                >
                    <Plus />
                    New dataset
                </Button>
            </div>
        </DialogContent>
    );
};
