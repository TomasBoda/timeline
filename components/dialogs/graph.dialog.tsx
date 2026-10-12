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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ValueType } from "@/core/spreadsheet-engine/runtime";
import { SheetCellId } from "@/core/types";
import { useEngine } from "@/hooks/engine/useEngine";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { useStepper } from "@/hooks/engine/useStepper";
import { useGraph } from "@/hooks/spreadsheet/useGraph";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import { ChartColumn } from "lucide-react";
import { useMemo, useState } from "react";
import { List } from "../list.component";
import { Button } from "../ui/button";

interface GraphDialogProps {
    id?: string;
    onClose?: () => void;
}

export const GraphDialog = ({ id, onClose }: GraphDialogProps) => {
    const engine = useEngine();
    const stepper = useStepper();
    const graph = useGraph();
    const selection = useSelection();
    const spreadsheet = useSpreadsheet();

    const graphCell = useMemo(() => {
        return graph.graphCells.find((graphCell) => graphCell.id === id);
    }, [graph.graphCells, id]);

    const graphCells = useMemo(() => {
        // TODO: fix this
        const shapeCells = Array.from(engine.values.entries())
            .filter(([key, values]) => {
                return values.values[stepper.step]?.type === ValueType.Shape;
            })
            .map(([cellId, values]) => cellId);

        return shapeCells;
    }, [engine.values, stepper.step]);

    const [title, setTitle] = useState<string>(graphCell?.title ?? "");
    const [graphCellId, setGraphCellId] = useState<string>(
        graphCell?.cellId ?? graphCells[0],
    );

    const onCreateClick = () => {
        const cellId = graphCellId as SheetCellId;
        const startCell = selection.normalized?.start;
        const endCell = selection.normalized?.end;

        if (!cellId || !startCell || !endCell || title.trim() === "") return;

        // the graph is placed onto the selected area of the active sheet
        graph.create({ cellId, title, sheet: spreadsheet.activeSheet, startCell, endCell });
        onClose?.();
    };

    const onUpdateClick = () => {
        if (!id) return;

        const cellId = graphCellId as SheetCellId;

        if (!cellId || title.trim() === "") return;

        graph.update(id, { title, cellId });
        onClose?.();
    };

    const onSaveClick = () => {
        if (id) {
            onUpdateClick();
        } else {
            onCreateClick();
        }
    };

    const dialogTitle = id ? "Update graph" : "Create graph";
    const dialogDescription = id
        ? "Update the graph in your spreadsheet."
        : "Create a new graph inside your spreadsheet.";
    const dialogButtonText = id ? "Update" : "Create";

    const isCreateButtonDisabled =
        graphCells.length === 0 || title.trim() === "";

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle className="flex flex-row items-center gap-2">
                    <ChartColumn
                        className="size-5"
                        color="var(--selection-border)"
                    />
                    {dialogTitle}
                </DialogTitle>

                <DialogDescription>{dialogDescription}</DialogDescription>
            </DialogHeader>

            <FieldGroup className="gap-3">
                <Field className="gap-2">
                    <FieldLabel>Title</FieldLabel>
                    <FieldDescription>
                        Title of the spreadsheet graph.
                    </FieldDescription>

                    <Input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </Field>
            </FieldGroup>

            <FieldGroup className="gap-3">
                <Field className="gap-2">
                    <FieldLabel>Source cell</FieldLabel>
                    <FieldDescription>
                        Cell to display in the spreadsheet graph.
                    </FieldDescription>

                    <Select
                        defaultValue={graphCells[0]}
                        value={graphCellId}
                        onValueChange={(value) => setGraphCellId(value)}
                    >
                        <SelectTrigger size="sm" className="shadow-none">
                            <SelectValue placeholder="Source cell">
                                {graphCellId}
                            </SelectValue>
                        </SelectTrigger>

                        {graphCells.length > 0 && (
                            <SelectContent>
                                <List
                                    items={graphCells}
                                    render={(item) => (
                                        <SelectItem key={item} value={item}>
                                            {item}
                                        </SelectItem>
                                    )}
                                />
                            </SelectContent>
                        )}
                    </Select>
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
                    className="rounded-full"
                    disabled={isCreateButtonDisabled}
                >
                    {dialogButtonText}
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
