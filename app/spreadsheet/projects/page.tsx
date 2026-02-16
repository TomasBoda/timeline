import { Model } from "@/api/model";
import { DialogProvider } from "@/hooks/useDialog";
import { ProjectsScreen } from "@/screens/projects/projects.screen";
import { getServerSupabase } from "@/utils/supabase/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Projects | Timeline",
};

interface UserData {
    user: Model.User;
    projects: Model.ProjectPartial[];
    recentProjects: Model.ProjectPartial[];
}

const fetchUserData = async (): Promise<UserData | undefined> => {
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
        .select(
            "id, user_id, title, description, public, created_at, updated_at",
        )
        .eq("user_id", response.data.user.id)
        .order("created_at", { ascending: false })
        .overrideTypes<Model.ProjectPartial[]>();

    if (getProjectsResponse.error) {
        return undefined;
    }

    const projects = getProjectsResponse.data ?? [];

    const recentProjects = projects
        .toSorted(
            (a: Model.ProjectPartial, b: Model.ProjectPartial) =>
                new Date(b.updated_at).getTime() -
                new Date(a.updated_at).getTime(),
        )
        .slice(0, 3);

    return { user, projects, recentProjects };
};

export default async function Page() {
    const userData = await fetchUserData();

    const user = userData?.user;
    const projects = userData?.projects ?? [];
    const recentProjects = userData?.recentProjects ?? [];

    if (!user) {
        return redirect("/auth/sign-in");
    }

    return (
        <DialogProvider>
            <ProjectsScreen
                projects={projects}
                recentProjects={recentProjects}
            />
        </DialogProvider>
    );
}
