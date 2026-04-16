import { List } from "@/components/list.component";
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
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useLambdas } from "@/hooks/spreadsheet/useLambdas";
import { useSyntaxHighlighting } from "@/hooks/general/useSyntaxHighlighting";
import { Parentheses, Plus, X } from "lucide-react";
import { useState } from "react";

interface NewLambdaDialogProps {
    onClose?: () => void;
}

export const NewLambdaDialog = ({ onClose }: NewLambdaDialogProps) => {
    const lambdas = useLambdas();

    const [identifier, setIdentifier] = useState<string>("");
    const [args, setArgs] = useState<string[]>([""]);
    const [body, setBody] = useState<string>("");

    const { highlighted: highlightedBody } = useSyntaxHighlighting({
        value: body,
    });

    const onAddArgumentClick = () => {
        setArgs((prev) => [...prev, ""]);
    };

    const onRemoveArgumentClick = (index: number) => {
        setArgs((prev) => prev.filter((_, i) => i !== index));
    };

    const onArgumentChange = (index: number, value: string) => {
        setArgs((prev) => prev.map((arg, i) => (i === index ? value : arg)));
    };

    const onCreateClick = () => {
        if (
            identifier.trim() === "" ||
            args.some((arg) => arg.trim() === "") ||
            body.trim() === "" ||
            !body.trim().startsWith("=")
        ) {
            return;
        }

        lambdas.create({
            identifier: identifier.trim(),
            args: args.map((arg) => arg.trim()),
            body: body.trim().substring(1).trim(),
        });

        onClose?.();
    };

    const isCreateButtonDisabled =
        identifier.trim() === "" ||
        args.some((arg) => arg.trim() === "") ||
        body.trim() === "" ||
        !body.trim().startsWith("=");

    return (
        <DialogContent className="w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle className="flex flex-row items-center gap-2">
                    <Parentheses
                        className="size-5"
                        color="var(--selection-border)"
                    />
                    Create lambda
                </DialogTitle>

                <DialogDescription>
                    Create a new lambda function in your spreadsheet.
                </DialogDescription>
            </DialogHeader>

            <FieldGroup className="gap-3">
                <Field className="gap-2">
                    <FieldLabel>Identifier</FieldLabel>
                    <FieldDescription>
                        Identifier of the lambda function.
                    </FieldDescription>

                    <Input
                        type="text"
                        placeholder="Identifier"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                    />
                </Field>
            </FieldGroup>

            <FieldGroup className="gap-3">
                <Field className="gap-2">
                    <FieldLabel>Arguments</FieldLabel>
                    <FieldDescription>
                        List of the lambda function arguments.
                    </FieldDescription>

                    <List
                        items={args}
                        render={(arg, index) => (
                            <div
                                className="grid w-full grid-cols-[1fr_auto] gap-2"
                                key={index}
                            >
                                <Input
                                    type="text"
                                    placeholder={`Argument ${index + 1}`}
                                    value={arg}
                                    onChange={(e) =>
                                        onArgumentChange(index, e.target.value)
                                    }
                                />

                                <Button
                                    variant="outline"
                                    size="icon-sm"
                                    onClick={() => onRemoveArgumentClick(index)}
                                >
                                    <X />
                                </Button>
                            </div>
                        )}
                    />

                    <Button variant="outline" onClick={onAddArgumentClick}>
                        <Plus />
                        New argument
                    </Button>
                </Field>
            </FieldGroup>

            <FieldGroup className="gap-3">
                <Field className="gap-2">
                    <FieldLabel>Body</FieldLabel>
                    <FieldDescription>
                        Formula of the lambda function.
                    </FieldDescription>

                    <div className="relative w-full">
                        <div
                            className="absolue top-0 left-0 h-[36px] w-full px-3 py-1 pt-2 font-mono text-sm! font-medium"
                            dangerouslySetInnerHTML={{
                                __html: highlightedBody,
                            }}
                        />

                        <Input
                            type="text"
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder="= INDEX(...)"
                            className="caret-primary absolute top-0 left-0 w-full bg-transparent font-mono text-transparent"
                            spellCheck={false}
                        />
                    </div>
                </Field>
            </FieldGroup>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>

                <Button
                    className="rounded-full"
                    onClick={onCreateClick}
                    disabled={isCreateButtonDisabled}
                >
                    Create
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
