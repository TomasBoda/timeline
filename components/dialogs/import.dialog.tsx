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
import { useGraph } from "@/hooks/useGraph";
import { useSimulation } from "@/hooks/useSimulation";
import { useStepper } from "@/hooks/useStepper";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { Cell, CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { Files } from "lucide-react";

interface ImportDialogProps {
    onClose?: () => void;
}

export const ImportDialog = ({ onClose }: ImportDialogProps) => {
    const simulation = useSimulation();
    const graph = useGraph();
    const stepper = useStepper();

    const loadFromDevice = (callback: (data: any) => void) => {
        const file = document.createElement("input");
        file.type = "file";
        file.accept = ".json";
        file.multiple = false;

        file.addEventListener("change", (e: Event) => {
            const selectedFile = (e.target as HTMLInputElement).files?.[0];
            if (!selectedFile) return;

            const reader = new FileReader();

            reader.onload = (event) => {
                try {
                    const text = event.target?.result as string;
                    const parsedData = JSON.parse(text);
                    callback(parsedData);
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

    const onImportClick = () => {
        loadFromDevice((data) => {
            if (!data.config || !data.data) return;

            simulation.setStopCondition(undefined);
            simulation.setResetCondition(undefined);
            graph.setPinnedCell(undefined);
            SpreadsheetData.reset();
            stepper.setStep(0);

            if (
                data.config.stopCondition &&
                typeof data.config.stopCondition === "string"
            ) {
                simulation.setStopCondition(data.config.stopCondition);
            }

            if (
                data.config.resetCondition &&
                typeof data.config.resetCondition === "string"
            ) {
                simulation.setResetCondition(data.config.resetCondition);
            }

            if (
                data.config.pinnedCell &&
                typeof data.config.pinnedCell === "string"
            ) {
                graph.setPinnedCell(data.config.pinnedCell);
            }

            for (const [key, value] of Object.entries(data.data)) {
                const cellId = key as CellId;
                const cellData = value as any;

                if (!cellData.formula || typeof cellData.formula !== "string")
                    continue;

                const data: Cell = {
                    formula: cellData.formula,
                    color: cellData.color ?? "#000000",
                    background: cellData.background ?? "transparent",
                    fontSize: cellData.fontSize ?? 12,
                    bold: cellData.bold ?? false,
                    italic: cellData.italic ?? false,
                    underline: cellData.underline ?? false,
                    align: cellData.align ?? "left",
                };

                SpreadsheetData.update(cellId, data);
            }

            onClose?.();
        });
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Import</DialogTitle>

                <DialogDescription>
                    Import local spreadsheet from your device.
                </DialogDescription>
            </DialogHeader>

            <Empty
                className="bg-sidebar cursor-copy border border-solid py-8! transition-colors"
                onClick={onImportClick}
            >
                <EmptyHeader>
                    <EmptyMedia variant="icon" className="border">
                        <Files />
                    </EmptyMedia>
                    <EmptyTitle>Add files</EmptyTitle>
                    <EmptyDescription>
                        Click to select files to import.
                    </EmptyDescription>
                </EmptyHeader>
            </Empty>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>
            </DialogFooter>
        </DialogContent>
    );
};
