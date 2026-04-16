import { Model } from "@/api/model";
import { SpreadsheetProvider } from "@/hooks/engine/useSpreadsheet";
import { StepperProvider } from "@/hooks/engine/useStepper";
import { ContainerRefProvider } from "@/hooks/general/useContainerRef";
import { AliasesProvider } from "@/hooks/spreadsheet/useAliases";
import { ClipboardProvider } from "@/hooks/spreadsheet/useClipboard";
import { FormulaProvider } from "@/hooks/spreadsheet/useFormula";
import { GraphProvider } from "@/hooks/spreadsheet/useGraph";
import { LambdasProvider } from "@/hooks/spreadsheet/useLambdas";
import { SelectionProvider } from "@/hooks/spreadsheet/useSelection";

import { EngineProvider } from "@/hooks/engine/useEngine";
import { ReferenceProvider } from "@/hooks/spreadsheet/useReference";
import { SimulationProvider } from "@/hooks/spreadsheet/useSimulation";
import { DialogProvider } from "@/hooks/general/useDialog";
import { ReactNode } from "react";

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
