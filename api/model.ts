import { ProjectData } from "@/screens/spreadsheet/spreadsheet.model";

/**  Module for the API types */
export namespace Model {
    export type ID = string;
    export type Timestamp = string;

    /** User database model */
    export interface User {
        /** ID of the user */
        id: ID;
        /** Name of the user */
        name: string;
        /** Email of the user */
        email: string;
        /** Role of the user */
        role: string;
        /** Whether the user has completed onboarding */
        onboarded: boolean;
        /** Whether the user has completed the tour */
        tour: boolean;
        /** User creation timestamp */
        created_at: Timestamp;
    }

    /** Project database model */
    export interface Project {
        /** ID of the project */
        id: ID;
        /** ID of the user the project belongs to */
        user_id: ID;
        /** Title of the project */
        title: string;
        /** Description of the project */
        description: string;
        /** Data of the project */
        data: ProjectData;
        /** Whether the project is public */
        public: boolean;
        /** Project creation timestamp */
        created_at: Timestamp;
        /** Project update timestamp */
        updated_at: Timestamp;
    }

    /** Dataset database model */
    export interface Dataset {
        /** ID of the dataset */
        id: ID;
        /** ID of the project the dataset belongs to */
        project_id: ID;
        /** Title of the dataset */
        title: string;
        /** Key of the dataset */
        key: string;
        /** Data of the dataset */
        data: DatasetData;
        /** Dataset creation timestamp */
        created_at: Timestamp;
    }

    export type ProjectPartial = Omit<Project, "data">;

    export type DatasetData = string[][];

    export type DatasetPartial = Omit<
        Dataset,
        "id" | "project_id" | "created_at"
    >;
}
