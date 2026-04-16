import { DATASETS } from "@/engine/datasets";
import { ProjectData } from "@/screens/spreadsheet/spreadsheet.model";
import { getClientSupabase } from "@/utils/supabase/client";
import { Model } from "./model";

/** Module for client-side API calls to the database */
export namespace ClientApi {
    /**
     * API response interface
     * @param T type of the data
     * @param error error message
     * @returns API response
     */
    export interface Response<T = any> {
        data?: T;
        error?: string;
    }

    /**
     * Creates an error API response
     * @param error error message
     * @returns error API response
     */
    const createError = (error: string): Response => ({ error });

    /**
     * Creates a success API response
     * @param data data to return
     * @returns success API response
     */
    const createSuccess = <T>(data?: T): Response<T> => ({ data });

    /** Auth module of the API */
    export namespace Auth {
        export interface SignInProps {
            email: string;
            password: string;
        }

        type SignInResponse = Promise<Response>;

        /**
         * Signs in the user with the given email and password
         * @param email user email
         * @param password user password
         * @returns response
         */
        export const signIn = async ({
            email,
            password,
        }: SignInProps): SignInResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const signInRequest = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (signInRequest.error) {
                return createError(
                    signInRequest.error.message ?? "Error signing in",
                );
            }

            return createSuccess();
        };

        export interface SignUpProps {
            name: string;
            email: string;
            password: string;
        }

        type SignUpResponse = Promise<Response<void>>;

        /**
         * Signs up the user with the given name, email and password
         * @param name user name
         * @param email user email
         * @param password user password
         * @returns response
         */
        export const signUp = async ({
            name,
            email,
            password,
        }: SignUpProps): SignUpResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const signUpRequest = await supabase.auth.signUp({
                email,
                password,
            });

            if (signUpRequest.error || !signUpRequest.data.user) {
                return createError(
                    signUpRequest.error?.message ?? "Error signing up",
                );
            }

            const { id } = signUpRequest.data.user;

            const createUserRequest = await supabase.from("users").insert({
                id,
                name,
                email,
            });

            if (createUserRequest.error) {
                return createError(
                    createUserRequest.error?.message ?? "Error creating user",
                );
            }

            return createSuccess();
        };

        type SignOutResponse = Promise<Response<void>>;

        /**
         * Signs out the user that is currently signed in
         * @returns response
         */
        export const signOut = async (): SignOutResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const signOutRequest = await supabase.auth.signOut();

            if (signOutRequest.error) {
                return createError("Error signing out");
            }

            return createSuccess();
        };

        interface ChangePasswordProps {
            user: Model.User;
            oldPassword: string;
            newPassword: string;
        }

        type ChangePasswordResponse = Promise<Response<void>>;

        /**
         * Updates the user's password
         * @param user user to update
         * @param oldPassword old password
         * @param newPassword new password
         * @returns response
         */
        export const changePassword = async ({
            user,
            oldPassword,
            newPassword,
        }: ChangePasswordProps): ChangePasswordResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const signInRequest = await supabase.auth.signInWithPassword({
                email: user.email,
                password: oldPassword,
            });

            if (signInRequest.error) {
                return createError("Old password is incorrect");
            }

            const changePasswordRequest = await supabase.auth.updateUser({
                password: newPassword,
            });

            if (changePasswordRequest.error) {
                return createError("Error changing password");
            }

            return createSuccess();
        };
    }

    /** User module of the API */
    export namespace User {
        export interface FinishOnboardingProps {
            user: Model.User;
        }

        type FinishOnboardingResponse = Promise<Response<void>>;

        /**
         * Finishes the user's onboarding
         * @param user user for which to finish onboarding
         * @returns response
         */
        export const finishOnboarding = async ({
            user,
        }: FinishOnboardingProps): FinishOnboardingResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const request = await supabase
                .from("users")
                .update({
                    onboarded: true,
                })
                .eq("id", user.id);

            if (request.error) {
                return createError("Error finishing onboarding");
            }

            return createSuccess();
        };

        export interface FinishTourProps {
            user: Model.User;
        }

        type FinishTourResponse = Promise<Response<void>>;

        /**
         * Finishes the user's tour
         * @param user user for which to finish tour
         * @returns response
         */
        export const finishTour = async ({
            user,
        }: FinishTourProps): FinishTourResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const finishTourRequest = await supabase
                .from("users")
                .update({ tour: true })
                .eq("id", user.id);

            if (finishTourRequest.error) {
                return createError("Error finishing tour");
            }

            return createSuccess();
        };
    }

    /** Projects module of the API */
    export namespace Projects {
        interface CreateProjectProps {
            user: Model.User;
            title: string;
            description: string;
            isPublic: boolean;
            data: ProjectData;
        }

        type CreateProjectResponse = Promise<Response<Model.Project>>;

        /**
         * Creates a new project for a user
         * @param user user for which to create a project
         * @param title project title
         * @param description project description
         * @param isPublic whether the project is public
         * @param data project data
         * @returns response
         */
        export const createProject = async ({
            user,
            title,
            description,
            isPublic,
            data,
        }: CreateProjectProps): CreateProjectResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const createProjectRequest = await supabase
                .from("projects")
                .insert({
                    user_id: user.id,
                    title,
                    description,
                    public: isPublic,
                    data,
                })
                .select()
                .overrideTypes<Model.Project[]>();

            if (
                createProjectRequest.error ||
                !createProjectRequest.data ||
                createProjectRequest.data.length !== 1
            ) {
                return createError("Error creating project");
            }

            const project = createProjectRequest.data[0];
            return createSuccess(project);
        };

        interface UpdateProjectProps {
            user: Model.User;
            project: Model.Project;
            title: string;
            description: string;
            isPublic: boolean;
            data: ProjectData;
        }

        type UpdateProjectResponse = Promise<Response<Model.Project>>;

        /**
         * Updates a project for a user
         * @param user user for which to update the project
         * @param project project to update
         * @param title project title
         * @param description project description
         * @param isPublic whether the project is public
         * @param data project data
         * @returns response
         */
        export const updateProject = async ({
            user,
            project,
            title,
            description,
            isPublic,
            data,
        }: UpdateProjectProps): UpdateProjectResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const response = await supabase
                .from("projects")
                .update({
                    user_id: user.id,
                    title,
                    description,
                    public: isPublic,
                    data,
                    updated_at: new Date().toISOString(),
                })
                .eq("id", project.id)
                .select()
                .overrideTypes<Model.Project[]>();

            if (
                response.error ||
                !response.data ||
                response.data?.length !== 1
            ) {
                return createError("Error updating project");
            }

            return createSuccess(response.data[0]);
        };

        interface DeleteProjectProps {
            project: Model.ProjectPartial;
        }

        type DeleteProjectResponse = Promise<Response<void>>;

        /**
         * Deletes a project for a user
         * @param project project to delete
         * @returns response
         */
        export const deleteProject = async ({
            project,
        }: DeleteProjectProps): DeleteProjectResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const deleteProjectRequest = await supabase
                .from("projects")
                .delete()
                .eq("id", project.id);

            if (deleteProjectRequest.error) {
                return createError("Error deleting project");
            }

            const deleteDatasetsRequest = await supabase
                .from("datasets")
                .delete()
                .eq("project_id", project.id);

            if (deleteDatasetsRequest.error) {
                return createError("Error deleting datasets");
            }

            return createSuccess();
        };

        interface CloneProjectProps {
            title: string;
            description: string;
            isPublic: boolean;
            data: ProjectData;
            user: Model.User;
            project: Model.Project;
        }

        type CloneProjectResponse = Promise<Response<Model.Project>>;

        /**
         * Clones an existing project for a user
         * @param title project title
         * @param description project description
         * @param isPublic whether the project is public
         * @param data project data
         * @param user user for which to clone the project
         * @param project project to clone
         * @returns response
         */
        export const cloneProject = async ({
            title,
            description,
            isPublic,
            data,
            user,
        }: CloneProjectProps): CloneProjectResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const response = await supabase
                .from("projects")
                .insert({
                    user_id: user.id,
                    title,
                    description,
                    public: isPublic,
                    data,
                })
                .select()
                .overrideTypes<Model.Project[]>();

            if (
                response.error ||
                !response.data ||
                response.data.length !== 1
            ) {
                return createError("Error cloning project");
            }

            const createDatasetsRequest = await supabase
                .from("datasets")
                .insert(
                    Array.from(DATASETS.values()).map((dataset) => ({
                        project_id: response.data[0].id,
                        title: dataset.title,
                        key: dataset.key,
                        data: dataset.data,
                    })),
                );

            if (createDatasetsRequest.error) {
                return createError("Error cloning datasets");
            }

            const project = response.data[0];
            return createSuccess(project);
        };

        interface DuplicateProjectProps {
            title: string;
            description: string;
            isPublic: boolean;
            data: ProjectData;
            user: Model.User;
        }

        type DuplicateProjectResponse = Promise<Response<Model.Project>>;

        /**
         * Duplicates an existing project for a user
         * @param title project title
         * @param description project description
         * @param isPublic whether the project is public
         * @param data project data
         * @param user user for which to duplicate the project
         * @returns response
         */
        export const duplicateProject = async ({
            title,
            description,
            isPublic,
            data,
            user,
        }: DuplicateProjectProps): DuplicateProjectResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const duplicateProjectRequest = await supabase
                .from("projects")
                .insert({
                    user_id: user.id,
                    title,
                    description,
                    public: isPublic,
                    data: data,
                })
                .select()
                .overrideTypes<Model.Project[]>();

            if (
                duplicateProjectRequest.error ||
                !duplicateProjectRequest.data ||
                duplicateProjectRequest.data.length !== 1
            ) {
                return createError("Error duplicating project");
            }

            const duplicatedProject = duplicateProjectRequest.data[0];

            const duplicateDatasetsRequest = await supabase
                .from("datasets")
                .insert(
                    Array.from(DATASETS.values()).map((dataset) => ({
                        project_id: duplicatedProject.id,
                        title: dataset.title,
                        key: dataset.key,
                        data: dataset.data,
                    })),
                );

            if (duplicateDatasetsRequest.error) {
                return createError("Error duplicating datasets");
            }

            const project = duplicatedProject;
            return createSuccess(project);
        };
    }

    /** Datasets module of the API */
    export namespace Datasets {
        interface CreateDatasetProps {
            project: Model.Project;
            title: string;
            key: string;
            data: Model.DatasetData;
        }

        type CreateDatasetResponse = Promise<Response<void>>;

        /**
         * Creates a new dataset for a project
         * @param project project for which to create the dataset
         * @param title dataset title
         * @param key dataset key
         * @param data dataset data
         * @returns response
         */
        export const createDataset = async ({
            project,
            title,
            key,
            data,
        }: CreateDatasetProps): CreateDatasetResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const createDatasetRequest = await supabase
                .from("datasets")
                .insert({
                    project_id: project.id,
                    title,
                    key,
                    data,
                });

            if (createDatasetRequest.error) {
                return createError("Error creating dataset");
            }

            return createSuccess();
        };

        interface DeleteDatasetProps {
            dataset: Model.Dataset;
        }

        type DeleteDatasetResponse = Promise<Response<void>>;

        /**
         * Deletes a dataset for a project
         * @param dataset dataset to delete
         * @returns response
         */
        export const deleteDataset = async ({
            dataset,
        }: DeleteDatasetProps): DeleteDatasetResponse => {
            const supabase = getClientSupabase();
            if (!supabase) return createError("Supabase not initialized");

            const response = await supabase
                .from("datasets")
                .delete()
                .eq("id", dataset.id);

            if (response.error) {
                return createError("Error deleting dataset");
            }

            return createSuccess();
        };
    }
}
