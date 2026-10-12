"use client";

import { SpreadsheetData } from "@/core/data";
import { SpreadsheetUtils } from "@/core/utils";
import { useCallback } from "react";
import { useEngine } from "../engine/useEngine";
import { useSpreadsheet } from "../engine/useSpreadsheet";
import { Aliases, useAliases } from "./useAliases";
import { useGraph } from "./useGraph";
import { Lambdas, useLambdas } from "./useLambdas";
import { useSimulation } from "./useSimulation";

/**
 * Hook that manages the spreadsheet sheets (creating, renaming, removing, switching)
 * and keeps everything that references sheets (formulas, aliases, lambdas, graphs,
 * simulation conditions and the dependency graph) consistent
 */
export const useSheets = () => {
    const spreadsheet = useSpreadsheet();
    const engine = useEngine();
    const aliases = useAliases();
    const lambdas = useLambdas();
    const graph = useGraph();
    const simulation = useSimulation();

    const { sheets, activeSheet, setActiveSheet } = spreadsheet;

    /**
     * Validates a sheet name
     * @param name name of the sheet
     * @param current current name of the sheet being renamed (if any)
     * @returns error message or undefined if the name is valid
     */
    const validate = useCallback(
        (name: string, current?: string) =>
            SpreadsheetUtils.validateSheetName(
                name,
                SpreadsheetData.getSheets(),
                current,
            ),
        [],
    );

    /** Generates a unique name for a new sheet (e.g. Sheet 2, Sheet 3, ...) */
    const getNewSheetName = useCallback(() => {
        const existing = SpreadsheetData.getSheets();
        let index = existing.length + 1;

        while (SpreadsheetUtils.resolveSheetName(`Sheet ${index}`, existing)) {
            index++;
        }

        return `Sheet ${index}`;
    }, []);

    /**
     * Creates a new sheet and makes it active
     * @param name name of the new sheet (generated if not provided)
     * @returns error message or undefined if the sheet was created
     */
    const create = (name?: string): string | undefined => {
        const sheetName = (name ?? getNewSheetName()).trim();

        const error = validate(sheetName);
        if (error) return error;

        SpreadsheetData.addSheet(sheetName);
        setActiveSheet(sheetName);

        // formulas referencing the (previously unknown) sheet need to be rebuilt
        engine.rebuild();

        return undefined;
    };

    /**
     * Renames a sheet and updates all references to it
     * @param oldName current name of the sheet
     * @param name new name of the sheet
     * @returns error message or undefined if the sheet was renamed
     */
    const rename = (oldName: string, name: string): string | undefined => {
        const newName = name.trim();
        if (newName === oldName) return undefined;

        const error = validate(newName, oldName);
        if (error) return error;

        const renameFormula = (formula?: string) =>
            formula === undefined
                ? undefined
                : SpreadsheetUtils.renameSheetInFormula(
                      formula,
                      oldName,
                      newName,
                  );

        const renameCellId = <T extends string | undefined>(cellId: T) => {
            if (cellId === undefined) return undefined;
            const parsed = SpreadsheetUtils.parseSheetCellId(cellId);
            if (parsed.sheet !== oldName) return cellId;
            return SpreadsheetUtils.toSheetCellId(newName, parsed.cellId);
        };

        // cells and formulas
        SpreadsheetData.renameSheet(oldName, newName);

        // aliases
        const newAliases: Aliases = new Map();
        for (const [alias, cellId] of aliases.aliases) {
            newAliases.set(alias, renameCellId(cellId)!);
        }
        aliases.set(newAliases);

        // lambdas
        const newLambdas: Lambdas = new Map();
        for (const [identifier, lambda] of lambdas.lambdas) {
            newLambdas.set(identifier, {
                ...lambda,
                body: renameFormula(lambda.body)!,
            });
        }
        lambdas.set(newLambdas);

        // graphs
        graph.setGraphCells(
            graph.graphCells.map((graphCell) => ({
                ...graphCell,
                cellId: renameCellId(graphCell.cellId)!,
                sheet: graphCell.sheet === oldName ? newName : graphCell.sheet,
            })),
        );
        graph.setPinnedCell(renameCellId(graph.pinnedCell));

        // simulation conditions
        simulation.setResetCondition(renameFormula(simulation.resetCondition));
        simulation.setStopCondition(renameFormula(simulation.stopCondition));

        if (activeSheet === oldName) {
            setActiveSheet(newName);
        }

        engine.rebuild({ aliases: newAliases, lambdas: newLambdas });

        return undefined;
    };

    /**
     * Removes a sheet together with its cells, graphs and aliases
     * @param name name of the sheet to remove
     * @returns error message or undefined if the sheet was removed
     */
    const remove = (name: string): string | undefined => {
        const existing = SpreadsheetData.getSheets();

        if (!existing.includes(name)) {
            return `Sheet '${name}' does not exist`;
        }

        if (existing.length <= 1) {
            return "Spreadsheet must contain at least one sheet";
        }

        const isInSheet = (cellId?: string) =>
            cellId !== undefined &&
            SpreadsheetUtils.parseSheetCellId(cellId).sheet === name;

        // switch to the neighbouring sheet if the active sheet is removed
        if (activeSheet === name) {
            const index = existing.indexOf(name);
            setActiveSheet(existing[index + 1] ?? existing[index - 1]);
        }

        SpreadsheetData.removeSheet(name);

        const newAliases: Aliases = new Map();
        for (const [alias, cellId] of aliases.aliases) {
            if (!isInSheet(cellId)) newAliases.set(alias, cellId);
        }
        aliases.set(newAliases);

        graph.setGraphCells(
            graph.graphCells.filter((graphCell) => graphCell.sheet !== name),
        );

        if (isInSheet(graph.pinnedCell)) {
            graph.setPinnedCell(undefined);
        }

        engine.rebuild({ aliases: newAliases });

        return undefined;
    };

    return {
        sheets,
        activeSheet,
        setActiveSheet,
        validate,
        create,
        rename,
        remove,
    };
};
