import { FUNCTIONS_INFO_LIST } from "@/engine/functions";
import { useSyntaxHighlighting } from "@/hooks/useSyntaxHighlighting";
import { useEffect, useMemo, useState } from "react";
import { Button } from "../ui/button";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";

interface FunctionsDialogProps {
    onClose: () => void;
}

export const FunctionsDialog = ({}: FunctionsDialogProps) => {
    const [search, setSearch] = useState<string>("");
    const [selectedFunctionIndex, setSelectedFunctionIndex] =
        useState<number>(0);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedFunctionIndex(0);
    }, [search]);

    const filteredFunctions = FUNCTIONS_INFO_LIST.sort((a, b) =>
        a.name.localeCompare(b.name),
    ).filter(
        (item) =>
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.description.toLowerCase().includes(search.toLowerCase()),
    );

    const selectedFunction = useMemo(() => {
        return filteredFunctions[selectedFunctionIndex];
    }, [filteredFunctions, selectedFunctionIndex]);

    const { highlighted } = useSyntaxHighlighting({
        value: selectedFunction?.example || "",
    });

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Functions</DialogTitle>

                <DialogDescription>
                    Explore the available functions and their usage.
                </DialogDescription>
            </DialogHeader>

            <div className="flex flex-col gap-2">
                <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search for a function"
                />

                {selectedFunction && (
                    <div className="w-full rounded-md border p-3">
                        <h3 className="text-sm font-semibold">
                            {selectedFunction.name}
                        </h3>
                        <p className="text-muted-foreground text-xs">
                            {selectedFunction.description}
                        </p>

                        <div
                            className="bg-muted mt-2 rounded-sm border px-3 py-2 font-mono text-sm font-medium"
                            dangerouslySetInnerHTML={{ __html: highlighted }}
                        />
                    </div>
                )}

                <ScrollArea className="h-[150px] rounded-md border">
                    {filteredFunctions.map((item, index) => (
                        <div
                            className={`hover:bg-muted p-3 ${selectedFunctionIndex === index ? "bg-muted" : ""}`}
                            onClick={() => setSelectedFunctionIndex(index)}
                            key={item.name}
                        >
                            <h3 className="text-sm font-medium">{item.name}</h3>
                        </div>
                    ))}
                </ScrollArea>
            </div>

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
