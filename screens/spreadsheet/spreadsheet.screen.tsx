import { Model } from "@/api/model";
import { ClipboardProvider } from "@/hooks/useClipboard";
import { CommandProvider } from "@/hooks/useCommand";
import { ContainerRefProvider } from "@/hooks/useContainerRef";
import { DialogProvider } from "@/hooks/useDialog";
import { EngineProvider } from "@/hooks/useEngine";
import { FormulaProvider } from "@/hooks/useFormula";
import { GraphProvider } from "@/hooks/useGraph";
import { ReferenceProvider } from "@/hooks/useReference";
import { RightSidebarProvider } from "@/hooks/useRightSidebar";
import { SimulationProvider } from "@/hooks/useSimulation";
import { SpreadsheetProvider } from "@/hooks/useSpreadsheet";
import { StepperProvider } from "@/hooks/useStepper";
import { TimelapseProvider } from "@/hooks/useTimelapse";
import { SelectionProvider } from "../../hooks/useSelection";
import { Formula } from "./formula/formula.component";
import { Spreadsheet } from "./spreadsheet.component";
import { Toolbar } from "./toolbar/toolbar.component";

interface SpreadsheetScreenProps {
    user?: Model.User;
    project?: Model.Project;
    projects?: Model.Project[];
}

export const SpreadsheetScreen = ({
    user,
    project,
    projects,
}: SpreadsheetScreenProps) => {
    return (
        <div className="overscroll-disabled fixed h-full w-full overflow-hidden">
            <ContainerRefProvider>
                <GraphProvider
                    defaultPinnedCell={project?.data?.config?.pinnedCell}
                >
                    <SimulationProvider project={project}>
                        <SpreadsheetProvider>
                            <FormulaProvider>
                                <SelectionProvider>
                                    <ReferenceProvider>
                                        <StepperProvider>
                                            <TimelapseProvider>
                                                <ClipboardProvider>
                                                    <EngineProvider>
                                                        <DialogProvider>
                                                            <CommandProvider
                                                                user={user}
                                                                project={
                                                                    project
                                                                }
                                                            >
                                                                <RightSidebarProvider
                                                                    user={user}
                                                                    content={
                                                                        <>
                                                                            <Toolbar
                                                                                user={
                                                                                    user
                                                                                }
                                                                                project={
                                                                                    project
                                                                                }
                                                                                projects={
                                                                                    projects
                                                                                }
                                                                            />

                                                                            <Formula />

                                                                            <Spreadsheet
                                                                                user={
                                                                                    user
                                                                                }
                                                                                project={
                                                                                    project
                                                                                }
                                                                                projects={
                                                                                    projects
                                                                                }
                                                                            />
                                                                        </>
                                                                    }
                                                                />
                                                            </CommandProvider>
                                                        </DialogProvider>
                                                    </EngineProvider>
                                                </ClipboardProvider>
                                            </TimelapseProvider>
                                        </StepperProvider>
                                    </ReferenceProvider>
                                </SelectionProvider>
                            </FormulaProvider>
                        </SpreadsheetProvider>
                    </SimulationProvider>
                </GraphProvider>
            </ContainerRefProvider>
        </div>
    );
};
