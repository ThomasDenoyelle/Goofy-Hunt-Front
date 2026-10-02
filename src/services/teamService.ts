import type { Team } from "../types/team";
import { apiFetch } from "./api";

interface ApiPlatformCollection<T> {
    member?: T[];
    "hydra:member"?: T[];
}

export async function getTeams(): Promise<Team[]> {
    const data = await apiFetch<ApiPlatformCollection<Team>>(
        "/teams"
    )
    
    return data.member ?? data["hydra:member"] ?? []
}