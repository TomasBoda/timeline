import { useSimulation } from "@/hooks/useSimulation";
import { useSyntaxHighlighting } from "@/hooks/useSyntaxHighlighting";
import { useState } from "react";
import { Button } from "../ui/button";
import {
    DialogClose,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import { Field, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

interface SimulationDialogProps {
    onClose: () => void;
}

export const SimulationDialog = ({ onClose }: SimulationDialogProps) => {
    const simulation = useSimulation();

    const [resetCondition, setResetCondition] = useState<string>(
        simulation.resetCondition ?? "",
    );

    const { highlighted } = useSyntaxHighlighting({ value: resetCondition });

    const save = async () => {
        simulation.setResetCondition(resetCondition);
        onClose();
    };

    return (
        <>
            <DialogHeader>
                <DialogTitle>Simulation</DialogTitle>

                <DialogDescription>
                    Manage your simulation stop and reset conditions.
                </DialogDescription>
            </DialogHeader>

            <div className="flex w-full flex-col gap-2">
                <Field className="gap-2">
                    <FieldLabel>Reset condition</FieldLabel>

                    <div className="relative w-full">
                        <div
                            className="absolue top-0 left-0 h-[36px] w-full px-3 py-1 pt-2 font-mono text-sm! font-medium"
                            dangerouslySetInnerHTML={{ __html: highlighted }}
                        />

                        <Input
                            type="text"
                            value={resetCondition}
                            onChange={(e) => setResetCondition(e.target.value)}
                            placeholder="fx"
                            className="caret-primary absolute top-0 left-0 w-full bg-transparent font-mono text-transparent"
                            spellCheck={false}
                        />
                    </div>
                </Field>
            </div>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                </DialogClose>

                <Button onClick={save}>Save</Button>
            </DialogFooter>
        </>
    );
};
