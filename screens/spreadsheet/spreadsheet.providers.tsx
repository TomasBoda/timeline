import { Model } from "@/api/model";
import { AliasesProvider } from "@/hooks/useAliases";
import { ClipboardProvider } from "@/hooks/useClipboard";
import { ContainerRefProvider } from "@/hooks/useContainerRef";
import { DialogProvider } from "@/hooks/useDialog";
import { EngineProvider } from "@/hooks/useEngine";
import { FormulaProvider } from "@/hooks/useFormula";
import { GraphProvider } from "@/hooks/useGraph";
import { LambdasProvider } from "@/hooks/useLambdas";
import { ReferenceProvider } from "@/hooks/useReference";
import { SimulationProvider } from "@/hooks/useSimulation";
import { SpreadsheetProvider } from "@/hooks/useSpreadsheet";
import { StepperProvider } from "@/hooks/useStepper";
import { ReactNode } from "react";
import { SelectionProvider } from "../../hooks/useSelection";

interface SpreadsheetProvidersProps {
    project?: Model.Project;
    children: ReactNode;
}

export const SpreadsheetProviders = ({
    project,
    children,
}: SpreadsheetProvidersProps) => {
    const defaultSpeed = project?.data?.config?.speed;
    const defaultPinnedCell = project?.data?.config?.pinnedCell;
    const defaultGraphCells = project?.data?.config?.graphs;
    const defaultAliases = project?.data?.config?.aliases;
    const defaultLambdas = project?.data?.config?.lambdas;

    return (
        <ContainerRefProvider>
            <SelectionProvider>
                <ClipboardProvider>
                    <SpreadsheetProvider>
                        <StepperProvider defaultSpeed={defaultSpeed}>
                            <FormulaProvider>
                                <AliasesProvider aliases={defaultAliases}>
                                    <LambdasProvider lambdas={defaultLambdas}>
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
                                                            {children}
                                                        </DialogProvider>
                                                    </ReferenceProvider>
                                                </EngineProvider>
                                            </SimulationProvider>
                                        </GraphProvider>
                                    </LambdasProvider>
                                </AliasesProvider>
                            </FormulaProvider>
                        </StepperProvider>
                    </SpreadsheetProvider>
                </ClipboardProvider>
            </SelectionProvider>
        </ContainerRefProvider>
    );
};
