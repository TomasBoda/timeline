import { Model } from "@/api/model";
import { SpreadsheetScreen } from "@/screens/spreadsheet/spreadsheet.screen";
import { getServerSupabase } from "@/utils/supabase/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Spreadsheet | Timeline",
};

interface UserData {
    user: Model.User;
    project?: Model.Project;
    projects: Model.ProjectPartial[];
    datasets?: Model.Dataset[];
}

const fetchUserData = async (id: string): Promise<UserData | undefined> => {
    const supabase = await getServerSupabase();
    const response = await supabase.auth.getUser();

    if (response.error || !response.data.user.id) {
        return undefined;
    }

    const getUserResponse = await supabase
        .from("users")
        .select("*")
        .eq("id", response.data.user.id)
        .overrideTypes<Model.User[]>();

    if (
        getUserResponse.error ||
        !getUserResponse.data ||
        getUserResponse.data.length !== 1
    ) {
        return undefined;
    }

    const user = getUserResponse.data[0];

    const getProjectsResponse = await supabase
        .from("projects")
        .select("id, user_id, title, description, public, created_at")
        .eq("user_id", response.data.user.id)
        .overrideTypes<Model.ProjectPartial[]>();

    if (getProjectsResponse.error) {
        return undefined;
    }

    const projects = getProjectsResponse.data ?? [];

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
        return redirect("/spreadsheet");
    }

    const project = getProjectResponse.data[0];

    const getDatasetsResponse = await supabase
        .from("datasets")
        .select("*")
        .eq("project_id", project.id)
        .overrideTypes<Model.Dataset[]>();

    if (getDatasetsResponse.error || !getDatasetsResponse.data) {
        return undefined;
    }

    const datasets = getDatasetsResponse.data ?? [];

    return { user, projects, project, datasets };
};

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
    const { id } = await params;
    const userData = await fetchUserData(id);

    const user = userData?.user;
    const project = userData?.project;
    const projects = userData?.projects;
    const datasets = userData?.datasets;

    if (!project) {
        return redirect("/spreadsheet");
    }

    return (
        <SpreadsheetScreen
            user={user}
            project={project}
            projects={projects}
            datasets={datasets}
        />
    );
}
