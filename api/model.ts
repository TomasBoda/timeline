// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Model {
    export type ID = string;
    export type Timestamp = string;

    export interface User {
        id: ID;
        name: string;
        email: string;
        created_at: Timestamp;
    }

    export interface Project {
        id: ID;
        user_id: ID;
        title: string;
        description: string;
        data: object;
        public: boolean;
        created_at: Timestamp;
    }
}
