import { ServerApi } from "@/api/api.server";
import { SpreadsheetScreen } from "@/screens/spreadsheet/spreadsheet.screen";
import { Metadata } from "next";
import { redirect } from "next/navigation";

interface PageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { id } = await params;

    const user = await ServerApi.Auth.getAuthUser();
    const project = await ServerApi.Projects.getProject(id, user?.id);

    const title = project?.title
        ? `${project.title} | Timeline`
        : "Spreadsheet | Timeline";
    const description = project?.description ?? "The New Era Spreadsheet";

    return { title, description };
}

export default async function Page({ params }: PageProps) {
    const { id } = await params;

    const user = await ServerApi.Auth.getAuthUser();
    const project = await ServerApi.Projects.getProject(id, user?.id);

    if (!project) {
        return redirect("/spreadsheet");
    }

    const datasets = await ServerApi.Datasets.getProjectDatasets(project.id);

    return (
        <SpreadsheetScreen user={user} project={project} datasets={datasets} />
    );
}
