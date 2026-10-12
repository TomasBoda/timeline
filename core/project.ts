import { DEFAULT_SHEET } from "@/core/constants";
import {
    ProjectData,
    SheetCellId,
    SpreadsheetConfigType,
    SpreadsheetDataType,
} from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";

export namespace ProjectUtils {
    /**
     * Normalizes project data into the multi-sheet format.
     * Projects created before sheets were introduced store cells as plain cell IDs (e.g. A1),
     * these are moved into the default sheet (e.g. Sheet 1!A1).
     * @param projectData project data (possibly in the legacy single-sheet format)
     * @returns project data with sheet-qualified cell IDs and a non-empty list of sheets
     */
    export const normalize = (projectData: ProjectData): ProjectData => {
        const config: SpreadsheetConfigType = projectData.config ?? {};

        const sheets: string[] = Array.isArray(config.sheets)
            ? config.sheets.filter(
                  (sheet) => typeof sheet === "string" && sheet.trim() !== "",
              )
            : [];

        const addSheet = (sheet: string) => {
            if (!sheets.includes(sheet)) sheets.push(sheet);
        };

        const qualify = (cellId: string): SheetCellId => {
            const qualified = SpreadsheetUtils.qualifyCellId(
                cellId,
                DEFAULT_SHEET,
            );
            addSheet(SpreadsheetUtils.parseSheetCellId(qualified).sheet!);
            return qualified;
        };

        const data: SpreadsheetDataType = {};

        for (const [key, cell] of Object.entries(projectData.data ?? {})) {
            data[qualify(key)] = cell;
        }

        const aliases = config.aliases
            ? Object.fromEntries(
                  Object.entries(config.aliases).map(([alias, cellId]) => [
                      alias,
                      qualify(cellId),
                  ]),
              )
            : undefined;

        const graphs = config.graphs?.map((graphCell) => {
            const sheet = graphCell.sheet ?? DEFAULT_SHEET;
            addSheet(sheet);
            return { ...graphCell, sheet, cellId: qualify(graphCell.cellId) };
        });

        const pinnedCell = config.pinnedCell
            ? qualify(config.pinnedCell)
            : undefined;

        if (sheets.length === 0) {
            sheets.push(DEFAULT_SHEET);
        }

        return {
            data,
            config: { ...config, sheets, aliases, graphs, pinnedCell },
        };
    };
}
