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
    Field,
    FieldDescription,
    FieldError,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Parser } from "@/core/spreadsheet-engine/parser";
import { SpreadsheetUtils } from "@/core/utils";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { useStepper } from "@/hooks/engine/useStepper";
import { useSyntaxHighlighting } from "@/hooks/general/useSyntaxHighlighting";
import { useAliases } from "@/hooks/spreadsheet/useAliases";
import { useLambdas } from "@/hooks/spreadsheet/useLambdas";
import { useSimulation } from "@/hooks/spreadsheet/useSimulation";
import { useMemo, useState } from "react";

interface SimulationDialogProps {
    onClose?: () => void;
}

export const SimulationDialog = ({ onClose }: SimulationDialogProps) => {
    const simulation = useSimulation();
    const aliases = useAliases();
    const lambdas = useLambdas();
    const stepper = useStepper();
    const spreadsheet = useSpreadsheet();

    const [speed, setSpeed] = useState(stepper.speed.toString());
    const [resetCondition, setResetCondition] = useState<string>(
        simulation.resetCondition ?? "",
    );
    const [stopCondition, setStopCondition] = useState<string>(
        simulation.stopCondition ?? "",
    );

    const [resetConditionError, setResetConditionError] = useState<string>();
    const [stopConditionError, setStopConditionError] = useState<string>();

    const { highlighted: highlightedResetCondition } = useSyntaxHighlighting({
        value: resetCondition,
    });
    const { highlighted: highlightedStopCondition } = useSyntaxHighlighting({
        value: stopCondition,
    });

    const validateCondition = (condition: string) => {
        if (condition.trim() === "") return undefined;

        const formula = SpreadsheetUtils.parseFormula(condition);

        if (formula.default) {
            return "Cannot have default formula";
        }

        if (!formula.primary) {
            return "Primary formula is required";
        }

        try {
            // conditions reference cells of the first sheet unless the sheet is specified
            new Parser(
                aliases.aliases,
                lambdas.lambdas,
                spreadsheet.sheets[0],
                spreadsheet.sheets,
            ).parse(formula.primary);
        } catch (error) {
            if (error instanceof Error) {
                return error.message;
            }

            return "Error";
        }

        return undefined;
    };

    const save = async () => {
        stepper.setSpeed(Number(speed));

        setResetConditionError(undefined);
        setStopConditionError(undefined);

        const resetConditionError = validateCondition(resetCondition);

        if (resetConditionError) {
            setResetConditionError(resetConditionError);
            return;
        }

        const stopConditionError = validateCondition(stopCondition);

        if (stopConditionError) {
            setStopConditionError(stopConditionError);
            return;
        }

        simulation.setResetCondition(
            resetCondition.trim() === "" ? undefined : resetCondition,
        );
        simulation.setStopCondition(
            stopCondition.trim() === "" ? undefined : stopCondition,
        );

        onClose?.();
    };

    const isSaveButtonDisabled = useMemo(() => {
        const value = speed.trim();
        return !/^[1-9]\d*$/.test(value);
    }, [speed]);

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Simulation</DialogTitle>

                <DialogDescription>
                    Manage your simulation stop and reset conditions.
                </DialogDescription>
            </DialogHeader>

            <div className="flex w-full flex-col gap-5">
                <Field className="gap-2">
                    <FieldLabel>Simulation Speed</FieldLabel>
                    <FieldDescription>
                        Set the speed of the simulation
                    </FieldDescription>

                    <Input
                        id="width"
                        value={speed}
                        onChange={(e) => setSpeed(e.target.value)}
                        className="col-span-2 h-8"
                        placeholder="Speed in milliseconds per step"
                    />

                    {resetConditionError && (
                        <FieldError>{resetConditionError}</FieldError>
                    )}
                </Field>

                <Field className="gap-2">
                    <FieldLabel>Reset condition</FieldLabel>
                    <FieldDescription>
                        Resets the step to 0 and continues to run.
                    </FieldDescription>

                    <div className="relative w-full">
                        <div
                            className="absolue top-0 left-0 h-[36px] w-full px-3 py-1 pt-2 font-mono text-sm! font-medium"
                            dangerouslySetInnerHTML={{
                                __html: highlightedResetCondition,
                            }}
                        />

                        <Input
                            type="text"
                            value={resetCondition}
                            onChange={(e) => setResetCondition(e.target.value)}
                            placeholder="e.g. = B5 > 10"
                            className="caret-primary absolute top-0 left-0 w-full bg-transparent font-mono text-transparent"
                            spellCheck={false}
                        />
                    </div>

                    {resetConditionError && (
                        <FieldError>{resetConditionError}</FieldError>
                    )}
                </Field>

                <Field className="gap-2">
                    <FieldLabel>Stop condition</FieldLabel>
                    <FieldDescription>
                        Resets the step to 0 and stops the simulation.
                    </FieldDescription>

                    <div className="relative w-full">
                        <div
                            className="absolue top-0 left-0 h-[36px] w-full px-3 py-1 pt-2 font-mono text-sm! font-medium"
                            dangerouslySetInnerHTML={{
                                __html: highlightedStopCondition,
                            }}
                        />

                        <Input
                            type="text"
                            value={stopCondition}
                            onChange={(e) => setStopCondition(e.target.value)}
                            placeholder="e.g. = AND(A2, B2 != 0)"
                            className="caret-primary absolute top-0 left-0 w-full bg-transparent font-mono text-transparent"
                            spellCheck={false}
                        />
                    </div>

                    {stopConditionError && (
                        <FieldError>{stopConditionError}</FieldError>
                    )}
                </Field>
            </div>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>

                <Button
                    onClick={save}
                    className="rounded-full"
                    disabled={isSaveButtonDisabled}
                >
                    Save
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
