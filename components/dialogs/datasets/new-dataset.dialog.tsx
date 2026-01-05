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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { getClientSupabase } from "@/utils/supabase/client";
import { Check, X } from "lucide-react";
import { useState } from "react";

interface NewDatasetDialogProps {
    user: Model.User;
    project: Model.Project;
    filename: string;
    data: any[];
    onClose?: () => void;
}

export const NewDatasetDialog = ({
    project,
    filename,
    data,
}: NewDatasetDialogProps) => {
    const message = useMessage();

    const [title, setTitle] = useState<string>("");
    const [key, setKey] = useState<string>("");

    const [loading, setLoading] = useState<boolean>(false);

    const isCreateButtonDisabled =
        !filename || !data || title.trim() === "" || key.trim() === "";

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
            message.show(MessageType.Error, "Could not create dataset");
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
                <div className="flex w-full flex-col gap-2">
                    {data && (
                        <FieldGroup className="gap-3">
                            <Field className="gap-2">
                                <FieldLabel>Name</FieldLabel>

                                <Input
                                    type="text"
                                    placeholder="Name"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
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
                        <span className="text-sm font-medium">{filename}</span>
                    </div>
                </div>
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
