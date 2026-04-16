import { ServerApi } from "@/api/api.server";
import { DialogProvider } from "@/hooks/ui/useDialog";
import { ProjectsScreen } from "@/screens/projects/projects.screen";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Projects | Timeline",
};

export default async function Page() {
    const user = await ServerApi.Auth.getAuthUser();

    if (!user) {
        return redirect("/auth/sign-in");
    }

    const projects = await ServerApi.Projects.getUserProjects(user);
    const recentProjects = ServerApi.Projects.getRecentProjects(projects);

    return (
        <DialogProvider>
            <ProjectsScreen
                projects={projects}
                recentProjects={recentProjects}
            />
        </DialogProvider>
    );
}
