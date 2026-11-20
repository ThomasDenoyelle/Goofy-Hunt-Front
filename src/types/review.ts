import type { User } from "./user";

export interface Review {
    id: number;
    rating: number;
    comment: string;
    createdAt?: string;
    reviewer: User;
}