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
import { DATASETS } from "@/engine/datasets";
import { useAliases } from "@/hooks/useAliases";
import { useGraph } from "@/hooks/useGraph";
import { useLambdas } from "@/hooks/useLambdas";
import { useSimulation } from "@/hooks/useSimulation";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { ProjectData } from "@/screens/spreadsheet/spreadsheet.model";
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface SaveProjectDialogProps {
    user: Model.User;
    project?: Model.Project;
}

export const SaveProjectDialog = ({
    user,
    project,
}: SaveProjectDialogProps) => {
    const spreadsheet = useSpreadsheet();
    const simulation = useSimulation();
    const aliases = useAliases();
    const lambdas = useLambdas();
    const graph = useGraph();

    const [title, setTitle] = useState(project?.title ?? "");
    const [description, setDescription] = useState(project?.description ?? "");
    const [isPublic, setIsPublic] = useState(project?.public ?? true);

    const [loading, setLoading] = useState(false);

    const save = async () => {
        setLoading(true);

        const supabase = getClientSupabase();

        const { pinnedCell } = graph;
        const { resetCondition, stopCondition } = simulation;

        const data: ProjectData = {
            config: {
                resetCondition,
                stopCondition,
                pinnedCell,
                aliases: Object.fromEntries(aliases.aliases),
                lambdas: Object.fromEntries(lambdas.lambdas),
                graphs: graph.graphCells,
            },
            data: spreadsheet.data,
        };

        const response = await supabase
            .from("projects")
            .insert({
                user_id: user.id,
                title,
                description,
                public: isPublic,
                data,
            })
            .select()
            .overrideTypes<Model.Project[]>();

        if (response.error || !response.data || response.data.length !== 1) {
            setLoading(false);

            toast.error("Error saving project", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        if (project && user.id !== project.user_id) {
            const createDatasetsRequest = await supabase
                .from("datasets")
                .insert(
                    Array.from(DATASETS.values()).map((dataset) => ({
                        project_id: response.data[0].id,
                        title: dataset.title,
                        key: dataset.key,
                        data: dataset.data,
                    })),
                );

            if (createDatasetsRequest.error) {
                setLoading(false);

                toast.error("Error cloning datasets", {
                    style: { borderRadius: "1000px" },
                    icon: <X className="size-4 text-[#d44e3d]" />,
                });

                return;
            }
        }

        window.location.href = `/spreadsheet/${response.data[0].id}`;
    };

    const update = async () => {
        if (!project) return;

        setLoading(true);

        const supabase = getClientSupabase();

        const { pinnedCell } = graph;
        const { resetCondition, stopCondition } = simulation;

        const data: ProjectData = {
            config: {
                resetCondition,
                stopCondition,
                pinnedCell,
                aliases: Object.fromEntries(aliases.aliases),
                lambdas: Object.fromEntries(lambdas.lambdas),
                graphs: graph.graphCells,
            },
            data: spreadsheet.data,
        };

        const response = await supabase
            .from("projects")
            .update({
                user_id: user.id,
                title,
                description,
                public: isPublic,
                data,
            })
            .eq("id", project.id);

        if (response.error) {
            setLoading(false);

            toast.error("Error updating project", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        window.location.href = `/spreadsheet/${project.id}`;
    };

    const onSaveClick = () => {
        if (project) {
            if (project.user_id !== user.id) {
                save();
            } else {
                update();
            }
        } else {
            save();
        }
    };

    const modalTitle = !!project
        ? project.user_id === user.id
            ? "Update project"
            : "Clone project"
        : "New project";
    const modalDescription = !!project
        ? project.user_id === user.id
            ? "Update your spreadsheet project."
            : "Clone this spreadsheet project."
        : "Create a new spreadsheet project.";

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>{modalTitle}</DialogTitle>

                <DialogDescription>{modalDescription}</DialogDescription>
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
                    onClick={onSaveClick}
                    disabled={loading}
                    className="rounded-full"
                >
                    {loading && <Spinner />}
                    Save
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
