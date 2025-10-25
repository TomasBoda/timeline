import { FormulaProvider } from "@/hooks/useFormula";
import { SelectionProvider } from "@/hooks/useSelection";
import { SpreadsheetProvider } from "@/hooks/useSpreadsheet";
import { StepperProvider } from "@/hooks/useStepper";
import { TimelapseProvider } from "@/hooks/useTimelapse";
import { Formula } from "./formula.component";
import { Spreadsheet } from "./spreadsheet.component";
import { Toolbar } from "./toolbar/toolbar.component";

export const SpreadsheetScreen = () => {
    return (
        <SpreadsheetProvider>
            <SelectionProvider>
                <FormulaProvider>
                    <StepperProvider>
                        <TimelapseProvider>
                            <div className="flex h-screen w-screen flex-col">
                                <Toolbar />
                                <Formula />
                                <Spreadsheet />
                            </div>
                        </TimelapseProvider>
                    </StepperProvider>
                </FormulaProvider>
            </SelectionProvider>
        </SpreadsheetProvider>
    );
};
