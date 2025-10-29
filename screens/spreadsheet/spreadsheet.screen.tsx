import { FormulaProvider } from "@/hooks/useFormula";
import { SpreadsheetProvider } from "@/hooks/useSpreadsheet";
import { StepperProvider } from "@/hooks/useStepper";
import { TimelapseProvider } from "@/hooks/useTimelapse";
import { Formula } from "./formula/formula.component";
import { Toolbar } from "./toolbar/toolbar.component";
import { ClipboardProvider } from "@/hooks/useClipboard";
import { EngineProvider } from "@/hooks/useEngine";
import { DialogProvider } from "@/hooks/useDialog";
import { Model } from "@/api/model";
import { Spreadsheet } from "./spreadsheet.component";
import { SelectionProvider } from "../../hooks/useSelection";
import { CommandProvider } from "@/hooks/useCommand";
interface SpreadsheetScreenProps {
    user: Model.User;
    project?: Model.Project;
    projects: Model.Project[];
}

export const SpreadsheetScreen = ({
    user,
    project,
    projects,
}: SpreadsheetScreenProps) => {
    return (
        <SpreadsheetProvider>
            <SelectionProvider>
                <FormulaProvider>
                    <StepperProvider>
                        <TimelapseProvider>
                            <ClipboardProvider>
                                <EngineProvider>
                                    <DialogProvider>
                                        <CommandProvider>
                                            <div className="flex h-screen w-screen flex-col">
                                                <Toolbar
                                                    user={user}
                                                    project={project}
                                                    projects={projects}
                                                />
                                                <Formula />

                                                <Spreadsheet
                                                    user={user}
                                                    project={project}
                                                    projects={projects}
                                                />
                                            </div>
                                        </CommandProvider>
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
