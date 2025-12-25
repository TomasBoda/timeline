import { Model } from "@/api/model";
import { Button } from "@/components/ui/button";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getClientSupabase } from "@/utils/supabase/client";
import { Check, Files, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface NewDatasetDialogProps {
    user: Model.User;
    project: Model.Project;
    onClose?: () => void;
}

export const NewDatasetDialog = ({ project }: NewDatasetDialogProps) => {
    const [filename, setFilename] = useState<string | undefined>(undefined);
    const [data, setData] = useState<any[] | undefined>(undefined);

    const [title, setTitle] = useState<string>("");
    const [key, setKey] = useState<string>("");

    const [loading, setLoading] = useState<boolean>(false);

    const isCreateButtonDisabled =
        !filename || !data || title.trim() === "" || key.trim() === "";

    const loadFromDevice = (
        callback: (filename: string, data: any) => void,
    ) => {
        const file = document.createElement("input");
        file.type = "file";
        file.accept = ".json";
        file.multiple = false;

        file.addEventListener("change", (e: Event) => {
            const selectedFile = (e.target as HTMLInputElement).files?.[0];
            if (!selectedFile) return;

            const filename = selectedFile.name;

            const reader = new FileReader();

            reader.onload = (event) => {
                try {
                    const text = event.target?.result as string;
                    const parsedData = JSON.parse(text);
                    callback(filename, parsedData);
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
        loadFromDevice((filename, data) => {
            setFilename(filename);

            if (!data || !Array.isArray(data)) return;

            const numbersOnly = data.every(
                (value) => typeof value === "number",
            );
            const stringsOnly = data.every(
                (value) => typeof value === "string",
            );
            const booleansOnly = data.every(
                (value) => typeof value === "boolean",
            );

            if (!numbersOnly && !stringsOnly && !booleansOnly) return;

            setData(data);
        });
    };

    const onCreateClick = async () => {
        if (loading) return;

        const supabase = getClientSupabase();

        setLoading(true);

        const createDatasetRequest = await supabase.from("datasets").insert({
            project_id: project.id,
            title: title.trim(),
            key: key.trim(),
            data,
        });

        if (createDatasetRequest.error) {
            setLoading(false);

            toast.error("Could not create dataset", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        window.location.reload();
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle className="flex flex-row items-center gap-2">
                    New dataset
                </DialogTitle>

                <DialogDescription>
                    Upload a new dataset from your device.
                </DialogDescription>
            </DialogHeader>

            <div className="mb-3 w-full">
                {!filename ? (
                    <Empty
                        className="bg-sidebar cursor-copy border border-solid py-8! transition-colors"
                        onClick={onUploadClick}
                    >
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <Files />
                            </EmptyMedia>
                            <EmptyTitle>Add files</EmptyTitle>
                            <EmptyDescription>
                                Click to select files to import.
                            </EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                ) : (
                    <div className="flex w-full flex-col gap-2">
                        {data && (
                            <FieldGroup className="gap-3">
                                <Field className="gap-2">
                                    <FieldLabel>Name</FieldLabel>

                                    <Input
                                        type="text"
                                        placeholder="Name"
                                        value={title}
                                        onChange={(e) =>
                                            setTitle(e.target.value)
                                        }
                                    />
                                </Field>

                                <Field className="gap-2">
                                    <FieldLabel>Key</FieldLabel>

                                    <Input
                                        type="text"
                                        placeholder="Key"
                                        value={key}
                                        onChange={(e) => setKey(e.target.value)}
                                    />
                                </Field>
                            </FieldGroup>
                        )}

                        <div className="bg-sidebar mt-3 flex w-full flex-row items-center gap-2 rounded-md border p-2">
                            {data ? (
                                <Check className="size-4 text-[#539641]" />
                            ) : (
                                <X className="size-4 text-[#d44e3d]" />
                            )}
                            <span className="text-sm font-medium">
                                {filename}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            <DialogFooter>
                <Button
                    variant="default"
                    className="rounded-full"
                    disabled={isCreateButtonDisabled || loading}
                    onClick={onCreateClick}
                >
                    {loading && <Spinner />}
                    Create
                </Button>

                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>
            </DialogFooter>
        </DialogContent>
    );
};
