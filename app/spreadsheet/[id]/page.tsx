import { Model } from "@/api/model";
import { SpreadsheetScreen } from "@/screens/spreadsheet/spreadsheet.screen";
import { getServerSupabase } from "@/utils/supabase/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";

interface PageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { id } = await params;

    const user = await getAuthUser();
    const project = await getRouteProject(id, user);

    return {
        title: project?.title
            ? `${project.title} | Timeline`
            : "Spreadsheet | Timeline",
        description: project?.description ?? "The New Era Spreadsheet",
    };
}

const getAuthUser = async (): Promise<Model.User | undefined> => {
    const supabase = await getServerSupabase();
    const getAuthUserRequest = await supabase.auth.getUser();

    if (getAuthUserRequest.error || !getAuthUserRequest.data.user.id) {
        return undefined;
    }

    const getUserResponse = await supabase
        .from("users")
        .select("*")
        .eq("id", getAuthUserRequest.data.user.id)
        .overrideTypes<Model.User[]>();

    if (
        getUserResponse.error ||
        !getUserResponse.data ||
        getUserResponse.data.length !== 1
    ) {
        return undefined;
    }

    return getUserResponse.data[0];
};

const getUserProjects = async (
    user: Model.User | undefined,
): Promise<Model.ProjectPartial[] | undefined> => {
    if (!user) return undefined;

    const supabase = await getServerSupabase();

    const getProjectsResponse = await supabase
        .from("projects")
        .select("id, user_id, title, description, public, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .overrideTypes<Model.ProjectPartial[]>();

    if (getProjectsResponse.error || !getProjectsResponse.data) {
        return undefined;
    }

    return getProjectsResponse.data;
};

const getRouteProject = async (
    id: string,
    user: Model.User | undefined,
): Promise<Model.Project | undefined> => {
    const supabase = await getServerSupabase();

    const getProjectResponse = await supabase
        .from("projects")
        .select("*")
        .eq("id", id)
        .overrideTypes<Model.Project[]>();

    if (
        getProjectResponse.error ||
        !getProjectResponse.data ||
        getProjectResponse.data.length !== 1
    ) {
        return undefined;
    }

    const project = getProjectResponse.data[0];

    if (project.user_id !== user?.id && !project.public) {
        return undefined;
    }

    return project;
};

const getDatasets = async (
    project: Model.Project | undefined,
): Promise<Model.Dataset[] | undefined> => {
    if (!project) return undefined;

    const supabase = await getServerSupabase();

    const getDatasetsResponse = await supabase
        .from("datasets")
        .select("*")
        .eq("project_id", project.id)
        .overrideTypes<Model.Dataset[]>();

    if (getDatasetsResponse.error || !getDatasetsResponse.data) {
        return undefined;
    }

    return getDatasetsResponse.data;
};

export default async function Page({ params }: PageProps) {
    const { id } = await params;

    const user = await getAuthUser();

    if (!user) {
        return redirect("/auth/sign-in");
    }

    const project = await getRouteProject(id, user);

    if (!project) {
        return redirect("/spreadsheet");
    }

    const projects = await getUserProjects(user);
    const datasets = await getDatasets(project);

    return (
        <SpreadsheetScreen
            user={user}
            project={project}
            projects={projects}
            datasets={datasets}
        />
    );
}
