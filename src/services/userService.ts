import type { User } from "../types/user";
import { apiFetch } from "./api";

interface ApiPlatformCollection<T> {
    member?: T[];
    "hydra:member"?: T[];
}

export async function getUsers(): Promise<User[]> {
    const data = await apiFetch<ApiPlatformCollection<User>>(
        "/users"
    )
    
    return data.member ?? data["hydra:member"] ?? []
}