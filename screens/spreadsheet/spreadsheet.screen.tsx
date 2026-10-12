import { Model } from "@/api/model";
import { Tour } from "@/components/tour.component";
import { ProjectUtils } from "@/core/project";
import { VirtualizationProvider } from "@/core/rendering-engine";
import { RightSidebarProvider } from "@/hooks/general/useRightSidebar";
import { Formula } from "./formula/formula.component";
import { SpreadsheetProviders } from "./spreadsheet.providers";
import { Spreadsheet } from "./spreadsheet/spreadsheet.component";
import { Toolbar } from "./toolbar/toolbar.component";

interface SpreadsheetScreenProps {
    user?: Model.User;
    project?: Model.Project;
    datasets?: Model.Dataset[];
}

export const SpreadsheetScreen = ({
    user,
    project: rawProject,
    datasets,
}: SpreadsheetScreenProps) => {
    // migrate projects created before sheets were introduced (A1 → Sheet 1!A1)
    const project = rawProject && {
        ...rawProject,
        data: ProjectUtils.normalize(rawProject.data),
    };

    const props = { user, project, datasets };

    return (
        <Tour user={user}>
            <div className="overscroll-disabled fixed h-full w-full overflow-hidden">
                <SpreadsheetProviders project={project}>
                    <VirtualizationProvider>
                        <RightSidebarProvider
                            defaultOpen={
                                project?.data.config.pinnedCell !== undefined
                            }
                            topContent={
                                <>
                                    <Toolbar {...props} />
                                    <Formula />
                                </>
                            }
                        >
                            <Spreadsheet {...props} />
                        </RightSidebarProvider>
                    </VirtualizationProvider>
                </SpreadsheetProviders>
            </div>
        </Tour>
    );
};
