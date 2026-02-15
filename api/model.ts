import { ProjectData } from "@/screens/spreadsheet/spreadsheet.model";

/**
 * Module for the API types
 */
export namespace Model {
    export type ID = string;
    export type Timestamp = string;

    /**
     * User database model
     * @param id user ID
     * @param name user name
     * @param email user email
     * @param role user role
     * @param onboarded whether the user has completed onboarding
     * @param tour whether the user has completed the tour
     * @param created_at user creation timestamp
     */
    export interface User {
        id: ID;
        name: string;
        email: string;
        role: string;
        onboarded: boolean;
        tour: boolean;
        created_at: Timestamp;
    }

    /**
     * Project database model
     * @param id project ID
     * @param user_id user ID
     * @param title project title
     * @param description project description
     * @param data project data
     * @param public whether the project is public
     * @param created_at project creation timestamp
     * @param updated_at project update timestamp
     */
    export interface Project {
        id: ID;
        user_id: ID;
        title: string;
        description: string;
        data: ProjectData;
        public: boolean;
        created_at: Timestamp;
        updated_at: Timestamp;
    }

    /**
     * Dataset database model
     * @param id dataset ID
     * @param project_id ID of the project the dataset belongs to
     * @param title dataset title
     * @param key dataset key
     * @param data dataset data
     * @param created_at dataset creation timestamp
     */
    export interface Dataset {
        id: ID;
        project_id: ID;
        title: string;
        key: string;
        data: DatasetData;
        created_at: Timestamp;
    }

    export type ProjectPartial = Omit<Project, "data">;

    export type DatasetData = string[][];

    export type DatasetPartial = Omit<
        Dataset,
        "id" | "project_id" | "created_at"
    >;
}
