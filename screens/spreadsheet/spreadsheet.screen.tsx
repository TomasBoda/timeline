import { SelectionProvider } from "@/hooks/useSelection";
import { Formula } from "./formula.component";
import { Spreadsheet } from "./spreadsheet.component";
import { Toolbar } from "./toolbar.component";

export const SpreadsheetScreen = () => {
    return (
        <SelectionProvider>
            <div className="w-screen h-screen flex flex-col">
                <Toolbar />
                <Formula />

                <Spreadsheet />
            </div>
        </SelectionProvider>
    );
};
