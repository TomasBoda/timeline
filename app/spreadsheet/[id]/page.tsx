import { Model } from "@/api/model";
import { SpreadsheetScreen } from "@/screens/spreadsheet/spreadsheet.screen";
import { getServerSupabase } from "@/utils/supabase/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Spreadsheet | TimeSheets",
};

export default async function Page({ params }) {
    const { id } = await params;

    const supabase = await getServerSupabase();
    const response = await supabase.auth.getUser();

    if (response.error) {
        return redirect("/auth/sign-in");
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
        return redirect("/auth/sign-in");
    }

    const user = getUserResponse.data[0];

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

    if (project.user_id !== user.id && !project.public) {
        return redirect("/spreadsheet");
    }

    const getProjectsResponse = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", response.data.user.id)
        .overrideTypes<Model.Project[]>();

    if (getProjectsResponse.error) {
        return redirect("/auth/sign-in");
    }

    const projects = getProjectsResponse.data ?? [];

    return (
        <SpreadsheetScreen user={user} project={project} projects={projects} />
    );
}
