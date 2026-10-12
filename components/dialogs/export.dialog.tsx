import { Button } from "@/components/ui/button";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ProjectData } from "@/core/types";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { useAliases } from "@/hooks/spreadsheet/useAliases";
import { useGraph } from "@/hooks/spreadsheet/useGraph";
import { useLambdas } from "@/hooks/spreadsheet/useLambdas";
import { useSimulation } from "@/hooks/spreadsheet/useSimulation";
import { useState } from "react";

interface ExportDialogProps {
    onClose?: () => void;
}

export const ExportDialog = ({ onClose }: ExportDialogProps) => {
    const spreadsheet = useSpreadsheet();
    const simulation = useSimulation();
    const aliases = useAliases();
    const lambdas = useLambdas();
    const graph = useGraph();

    const [filename, setFilename] = useState("");

    const download = (data: ProjectData) => {
        const blob = new Blob([JSON.stringify(data)], {
            type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename.trim();
        a.click();
    };

    const onExportClick = () => {
        const { pinnedCell } = graph;
        const { resetCondition, stopCondition } = simulation;

        const data: ProjectData = {
            config: {
                sheets: spreadsheet.sheets,
                resetCondition,
                stopCondition,
                pinnedCell,
                aliases: Object.fromEntries(aliases.aliases),
                lambdas: Object.fromEntries(lambdas.lambdas),
                graphs: graph.graphCells,
            },
            data: spreadsheet.data,
        };

        download(data);
        onClose?.();
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Export</DialogTitle>

                <DialogDescription>
                    Save your spreadsheet locally to your device.
                </DialogDescription>
            </DialogHeader>

            <div className="flex w-full flex-col">
                <Field className="gap-2">
                    <FieldLabel>Filename</FieldLabel>

                    <Input
                        type="text"
                        placeholder="Enter filename..."
                        value={filename}
                        onChange={(e) => setFilename(e.target.value)}
                    />
                </Field>
            </div>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>

                <Button
                    variant="default"
                    className="rounded-full"
                    onClick={onExportClick}
                    disabled={filename.trim() === ""}
                >
                    Export
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
