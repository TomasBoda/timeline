import { Model } from "@/api/model";
import { Tour } from "@/components/tour.component";
import { AliasesProvider } from "@/hooks/useAliases";
import { ClipboardProvider } from "@/hooks/useClipboard";
import { ContainerRefProvider } from "@/hooks/useContainerRef";
import { DialogProvider } from "@/hooks/useDialog";
import { EngineProvider } from "@/hooks/useEngine";
import { FormulaProvider } from "@/hooks/useFormula";
import { GraphProvider } from "@/hooks/useGraph";
import { LambdasProvider } from "@/hooks/useLambdas";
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
    projects?: Model.ProjectPartial[];
    datasets?: Model.Dataset[];
}

export const SpreadsheetScreen = ({
    user,
    project,
    projects,
    datasets,
}: SpreadsheetScreenProps) => {
    const props = { user, project, projects, datasets };
    const defaultSpeed = project?.data?.config?.speed;
    const defaultPinnedCell = project?.data?.config?.pinnedCell;
    const defaultGraphCells = project?.data?.config?.graphs;
    const defaultAliases = project?.data?.config?.aliases;
    const defaultLambdas = project?.data?.config?.lambdas;

    return (
        <Tour user={user}>
            <div className="overscroll-disabled fixed h-full w-full overflow-hidden">
                <ContainerRefProvider>
                    <SelectionProvider>
                        <ClipboardProvider>
                            <SpreadsheetProvider>
                                <TimelapseProvider>
                                    <StepperProvider
                                        defaultSpeed={defaultSpeed}
                                    >
                                        <FormulaProvider>
                                            <AliasesProvider
                                                aliases={defaultAliases}
                                            >
                                                <LambdasProvider
                                                    lambdas={defaultLambdas}
                                                >
                                                    <GraphProvider
                                                        defaultPinnedCell={
                                                            defaultPinnedCell
                                                        }
                                                        defaultGraphCells={
                                                            defaultGraphCells
                                                        }
                                                    >
                                                        <SimulationProvider
                                                            project={project}
                                                        >
                                                            <EngineProvider>
                                                                <ReferenceProvider>
                                                                    <DialogProvider>
                                                                        <RightSidebarProvider
                                                                            user={
                                                                                user
                                                                            }
                                                                            topContent={
                                                                                <>
                                                                                    <Toolbar
                                                                                        {...props}
                                                                                    />
                                                                                    <Formula />
                                                                                </>
                                                                            }
                                                                            sidebarContent={
                                                                                <Spreadsheet
                                                                                    {...props}
                                                                                />
                                                                            }
                                                                        />
                                                                    </DialogProvider>
                                                                </ReferenceProvider>
                                                            </EngineProvider>
                                                        </SimulationProvider>
                                                    </GraphProvider>
                                                </LambdasProvider>
                                            </AliasesProvider>
                                        </FormulaProvider>
                                    </StepperProvider>
                                </TimelapseProvider>
                            </SpreadsheetProvider>
                        </ClipboardProvider>
                    </SelectionProvider>
                </ContainerRefProvider>
            </div>
        </Tour>
    );
};
