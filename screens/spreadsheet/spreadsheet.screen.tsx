import { FormulaProvider } from "@/hooks/useFormula";
import { SelectionProvider } from "@/hooks/useSelection";
import { SpreadsheetProvider } from "@/hooks/useSpreadsheet";
import { StepperProvider } from "@/hooks/useStepper";
import { TimelapseProvider } from "@/hooks/useTimelapse";
import { Formula } from "./formula.component";
import { Spreadsheet } from "./spreadsheet.component";
import { Toolbar } from "./toolbar/toolbar.component";
import { ClipboardProvider } from "@/hooks/useClipboard";
import { EngineProvider } from "@/hooks/useEngine";
import { DialogProvider } from "@/hooks/useDialog";

export const SpreadsheetScreen = () => {
    return (
        <SpreadsheetProvider>
            <SelectionProvider>
                <FormulaProvider>
                    <StepperProvider>
                        <TimelapseProvider>
                            <ClipboardProvider>
                                <EngineProvider>
                                    <DialogProvider>
                                        <div className="flex h-screen w-screen flex-col">
                                            <Toolbar />
                                            <Formula />
                                            <Spreadsheet />
                                        </div>
                                    </DialogProvider>
                                </EngineProvider>
                            </ClipboardProvider>
                        </TimelapseProvider>
                    </StepperProvider>
                </FormulaProvider>
            </SelectionProvider>
        </SpreadsheetProvider>
    );
};
