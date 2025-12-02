import { Model } from "@/api/model";
import { ClipboardProvider } from "@/hooks/useClipboard";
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

interface SpreadsheetContentProps {
    user?: Model.User;
    project?: Model.Project;
    projects?: Model.Project[];
}

const SpreadsheetContent = ({
    user,
    project,
    projects,
}: SpreadsheetContentProps) => {
    const props = { user, project, projects };

    return (
        <>
            <Toolbar {...props} />
            <Formula />
            <Spreadsheet {...props} />
        </>
    );
};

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
    const props = { user, project, projects };
    const defaultPinnedCell = project?.data?.config?.pinnedCell;

    return (
        <div className="overscroll-disabled fixed h-full w-full overflow-hidden">
            <ContainerRefProvider>
                <SelectionProvider>
                    <ClipboardProvider>
                        <SpreadsheetProvider>
                            <TimelapseProvider>
                                <StepperProvider>
                                    <FormulaProvider>
                                        <GraphProvider
                                            defaultPinnedCell={
                                                defaultPinnedCell
                                            }
                                        >
                                            <SimulationProvider
                                                project={project}
                                            >
                                                <EngineProvider>
                                                    <ReferenceProvider>
                                                        <DialogProvider>
                                                            <RightSidebarProvider
                                                                user={user}
                                                                content={
                                                                    <SpreadsheetContent
                                                                        {...props}
                                                                    />
                                                                }
                                                            />
                                                        </DialogProvider>
                                                    </ReferenceProvider>
                                                </EngineProvider>
                                            </SimulationProvider>
                                        </GraphProvider>
                                    </FormulaProvider>
                                </StepperProvider>
                            </TimelapseProvider>
                        </SpreadsheetProvider>
                    </ClipboardProvider>
                </SelectionProvider>
            </ContainerRefProvider>
        </div>
    );
};
