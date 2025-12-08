"use client";

import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Analyzer } from "@/engine/analyzer";
import { useTimelapse } from "@/hooks/useTimelapse";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { Bug } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { List } from "./list.component";

export const Debug = () => {
    const timelapse = useTimelapse();
    const [timeMap, setTimeMap] = useState<Map<CellId, number>>(new Map());

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTimeMap(new Map(Analyzer.getTimeMap()));
    }, [timelapse.timelapse]);

    const timeMapArray = useMemo(() => {
        return Array.from(timeMap.entries())
            .sort(
                (a, b) =>
                    SpreadsheetUtils.cellIdToCoords(a[0]).ci -
                        SpreadsheetUtils.cellIdToCoords(b[0]).ci ||
                    SpreadsheetUtils.cellIdToCoords(a[0]).ri -
                        SpreadsheetUtils.cellIdToCoords(b[0]).ri,
            )
            .sort((a, b) => b[1] - a[1]);
    }, [timeMap]);

    if (timeMapArray.length === 0) return null;

    return (
        <Popover>
            <Hint label="Debug mode">
                <PopoverTrigger asChild>
                    <Button size="icon-sm" variant="ghost">
                        <Bug />
                    </Button>
                </PopoverTrigger>
            </Hint>

            <PopoverContent align="end" className="p-3">
                <h3 className="mb-1 ml-1 text-sm font-medium">Debug mode</h3>

                <p className="text-muted-foreground mb-2 ml-1 text-xs font-normal">
                    Browse through time-dependent cells.
                </p>

                <div className="max-h-[200px] overflow-y-auto">
                    <Table className="cursor-default">
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[150px] text-xs">
                                    Cell
                                </TableHead>
                                <TableHead className="w-[150px] text-xs">
                                    Time
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            <List
                                items={timeMapArray}
                                render={([cellId, time]) => (
                                    <TableRow key={cellId}>
                                        <TableCell className="w-[150px] text-xs">
                                            {cellId}
                                        </TableCell>
                                        <TableCell className="w-[150px] text-xs">
                                            {time === 0 ? "-" : time}
                                        </TableCell>
                                    </TableRow>
                                )}
                            />
                        </TableBody>
                    </Table>
                </div>
            </PopoverContent>
        </Popover>
    );
};
