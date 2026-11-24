import type { User } from "./user";

export interface Team {
    id: number;
    name: string;
    owner: User
    teamates: User[];
}