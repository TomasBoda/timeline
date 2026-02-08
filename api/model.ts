import { ProjectData } from "@/screens/spreadsheet/spreadsheet.model";

export namespace Model {
    export type ID = string;
    export type Timestamp = string;

    export interface User {
        id: ID;
        name: string;
        email: string;
        role: string;
        onboarded: boolean;
        tour: boolean;
        created_at: Timestamp;
    }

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

    export type ProjectPartial = Omit<Project, "data">;

    export type DatasetData = string[][];

    export interface Dataset {
        id: ID;
        project_id: ID;
        title: string;
        key: string;
        data: DatasetData;
        created_at: Timestamp;
    }

    export type DatasetPartial = Omit<
        Dataset,
        "id" | "project_id" | "created_at"
    >;
}
