import type { User } from "./user";

export interface Team {
    id: number;
    groupName: string;
    owner: User
    teamates: User[];
}