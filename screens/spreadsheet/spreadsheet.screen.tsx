import { Model } from "@/api/model";
import { Tour } from "@/components/tour.component";
import { RightSidebarProvider } from "@/hooks/ui/useRightSidebar";
import { Formula } from "./formula/formula.component";
import { Spreadsheet } from "./spreadsheet.component";
import { SpreadsheetProviders } from "./spreadsheet.providers";
import { Toolbar } from "./toolbar/toolbar.component";

interface SpreadsheetScreenProps {
    user?: Model.User;
    project?: Model.Project;
    datasets?: Model.Dataset[];
}

export const SpreadsheetScreen = ({
    user,
    project,
    datasets,
}: SpreadsheetScreenProps) => {
    const props = { user, project, datasets };

    return (
        <Tour user={user}>
            <div className="overscroll-disabled fixed h-full w-full overflow-hidden">
                <SpreadsheetProviders project={project}>
                    <RightSidebarProvider
                        topContent={
                            <>
                                <Toolbar {...props} />
                                <Formula />
                            </>
                        }
                    >
                        <Spreadsheet {...props} />
                    </RightSidebarProvider>
                </SpreadsheetProviders>
            </div>
        </Tour>
    );
};
