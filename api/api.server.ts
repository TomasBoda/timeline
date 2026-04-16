import { getServerSupabase } from "@/utils/supabase/server";
import { Model } from "./model";

/** Module for server-side API calls to the database */
export namespace ServerApi {
    /** Auth module of the API */
    export namespace Auth {
        export const getAuthUser = async (): Promise<
            Model.User | undefined
        > => {
            const supabase = await getServerSupabase();
            if (!supabase) return undefined;

            const getAuthUserResponse = await supabase.auth.getUser();

            if (
                getAuthUserResponse.error ||
                !getAuthUserResponse.data.user.id
            ) {
                return undefined;
            }

            const userId = getAuthUserResponse.data.user.id;

            const getUserResponse = await supabase
                .from("users")
                .select("*")
                .eq("id", userId)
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
    }

    /** Projects module of the API */
    export namespace Projects {
        export const getUserProjects = async (
            user: Model.User,
        ): Promise<Model.ProjectPartial[]> => {
            const supabase = await getServerSupabase();
            if (!supabase) return [];

            const getProjectsResponse = await supabase
                .from("projects")
                .select(
                    "id, user_id, title, description, public, created_at, updated_at",
                )
                .eq("user_id", user.id)
                .order("created_at", { ascending: false })
                .overrideTypes<Model.ProjectPartial[]>();

            if (getProjectsResponse.error) {
                return [];
            }

            return getProjectsResponse.data ?? [];
        };

        export const getRecentProjects = (
            projects: Model.ProjectPartial[],
        ): Model.ProjectPartial[] => {
            return projects
                .toSorted(
                    (a: Model.ProjectPartial, b: Model.ProjectPartial) =>
                        new Date(b.updated_at).getTime() -
                        new Date(a.updated_at).getTime(),
                )
                .slice(0, 3);
        };

        export const getProject = async (
            projectId: Model.ID,
            userId?: Model.ID,
        ): Promise<Model.Project | undefined> => {
            const supabase = await getServerSupabase();
            if (!supabase) return undefined;

            const getProjectResponse = await supabase
                .from("projects")
                .select("*")
                .eq("id", projectId)
                .overrideTypes<Model.Project[]>();

            if (
                getProjectResponse.error ||
                !getProjectResponse.data ||
                getProjectResponse.data.length !== 1
            ) {
                return undefined;
            }

            const project = getProjectResponse.data[0];

            if (project.user_id !== userId && !project.public) {
                return undefined;
            }

            return project;
        };
    }

    /** Datasets module of the API */
    export namespace Datasets {
        export const getProjectDatasets = async (
            projectId: Model.ID,
        ): Promise<Model.Dataset[] | undefined> => {
            const supabase = await getServerSupabase();
            if (!supabase) return [];

            const getDatasetsResponse = await supabase
                .from("datasets")
                .select("*")
                .eq("project_id", projectId)
                .overrideTypes<Model.Dataset[]>();

            if (getDatasetsResponse.error || !getDatasetsResponse.data) {
                return undefined;
            }

            return getDatasetsResponse.data as Model.Dataset[];
        };
    }
}
