import { Model } from "@/api/model";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Field,
    FieldContent,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface DuplicateProjectDialogProps {
    user: Model.User;
    project: Model.Project;
    datasets: Model.Dataset[];
}

export const DuplicateProjectDialog = ({
    user,
    project,
    datasets,
}: DuplicateProjectDialogProps) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [isPublic, setIsPublic] = useState(true);

    const [loading, setLoading] = useState(false);

    const duplicate = async () => {
        setLoading(true);

        const supabase = getClientSupabase();

        const duplicateProjectRequest = await supabase
            .from("projects")
            .insert({
                user_id: user.id,
                title,
                description,
                public: isPublic,
                data: project.data,
            })
            .select()
            .overrideTypes<Model.Project[]>();

        if (
            duplicateProjectRequest.error ||
            !duplicateProjectRequest.data ||
            duplicateProjectRequest.data.length !== 1
        ) {
            setLoading(false);

            toast.error("Error duplicating project", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        const duplicatedProject = duplicateProjectRequest.data[0];

        const duplicateDatasetsRequest = await supabase.from("datasets").insert(
            datasets.map((dataset) => ({
                project_id: duplicatedProject.id,
                title: dataset.title,
                key: dataset.key,
                data: dataset.data,
            })),
        );

        if (duplicateDatasetsRequest.error) {
            setLoading(false);

            toast.error("Error duplicating datasets", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        window.location.href = `/spreadsheet/${duplicatedProject.id}`;
    };

    const onDuplicateClick = () => {
        duplicate();
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Duplicate project</DialogTitle>

                <DialogDescription>
                    Duplicate this spreadsheet project.
                </DialogDescription>
            </DialogHeader>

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
                    <FieldLabel>Description</FieldLabel>

                    <Textarea
                        placeholder="Description"
                        className="h-25 resize-none"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </Field>

                <Field className="gap-2">
                    <FieldLabel>Sharing</FieldLabel>

                    <FieldContent>
                        <Label className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-aria-checked:border-[rgb(140,108,209)] has-aria-checked:bg-[rgba(140,108,209,0.1)] dark:has-aria-checked:border-blue-900 dark:has-aria-checked:bg-blue-950">
                            <Checkbox
                                defaultChecked={isPublic}
                                onCheckedChange={(value) =>
                                    setIsPublic(value as boolean)
                                }
                                className="data-[state=checked]:border-[rgb(140,108,209)] data-[state=checked]:bg-[rgb(140,108,209)] data-[state=checked]:text-white dark:data-[state=checked]:border-[rgb(140,108,209)] dark:data-[state=checked]:bg-blue-700"
                            />

                            <div className="grid gap-1.5 font-normal">
                                <p className="text-sm leading-none font-medium">
                                    Public access
                                </p>
                                <p className="text-muted-foreground text-sm">
                                    Enable public access using a link.
                                </p>
                            </div>
                        </Label>
                    </FieldContent>
                </Field>
            </FieldGroup>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>

                <Button
                    onClick={onDuplicateClick}
                    disabled={loading}
                    className="rounded-full"
                >
                    {loading && <Spinner />}
                    Duplicate
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
