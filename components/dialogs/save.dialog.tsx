import { Button } from "../ui/button";
import {
    DialogClose,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import { Field, FieldContent, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Switch } from "../ui/switch";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface SaveDialogProps {
    onClose: () => void;
}

export const SaveDialog = ({ onClose }: SaveDialogProps) => {
    return (
        <>
            <DialogHeader>
                <DialogTitle>Save project</DialogTitle>

                <DialogDescription>
                    Save your spreadsheet project.
                </DialogDescription>
            </DialogHeader>

            <FieldGroup className="gap-3">
                <Field className="gap-2">
                    <FieldLabel>Name</FieldLabel>

                    <Input type="text" placeholder="Name" />
                </Field>

                <Field className="gap-2">
                    <FieldLabel>Description</FieldLabel>

                    <Textarea
                        placeholder="Description"
                        className="h-25 resize-none"
                    />
                </Field>

                <Field className="gap-2">
                    <FieldLabel>Sharing</FieldLabel>

                    {/* <FieldContent>
                        Allow acess using a link.
                        <Switch />
                    </FieldContent> */}

                    <FieldContent>
                        <Label className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-aria-checked:border-[rgb(140,108,209)] has-aria-checked:bg-[rgba(140,108,209,0.1)] dark:has-aria-checked:border-blue-900 dark:has-aria-checked:bg-blue-950">
                            <Checkbox
                                id="toggle-2"
                                defaultChecked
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
                    <Button variant="outline">Cancel</Button>
                </DialogClose>

                <Button>Save</Button>
            </DialogFooter>
        </>
    );
};
