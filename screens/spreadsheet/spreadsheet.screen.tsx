import { SelectionProvider } from "@/hooks/useSelection";
import { Spreadsheet } from "./spreadsheet.component";
import { Toolbar } from "./toolbar/toolbar.component";
import { FormulaProvider } from "@/hooks/useFormula";
import { Formula } from "./formula.component";
import { SpreadsheetProvider } from "@/hooks/useSpreadsheet";

export const SpreadsheetScreen = () => {
    return (
        <SpreadsheetProvider>
            <SelectionProvider>
                <FormulaProvider>
                    <div className="w-screen h-screen flex flex-col">
                        <Toolbar />
                        <Formula />
                        <Spreadsheet />
                    </div>
                </FormulaProvider>
            </SelectionProvider>
        </SpreadsheetProvider>
    );
};
