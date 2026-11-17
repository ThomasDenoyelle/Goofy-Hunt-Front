import type { Team } from "../types/team";
import { apiFetch } from "./api";

interface ApiPlatformCollection<T> {
    member?: T[];
    "hydra:member"?: T[];
}

export async function getTeams(): Promise<Team[]> {
    const data = await apiFetch<ApiPlatformCollection<Team>>(
        "/player_groups"
    )
    
    return data.member ?? data["hydra:member"] ?? []
}

export async function getTeam(id: number, token: string): Promise<Team> {
    return await apiFetch<Team>(
        `/teams/${id}`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );
}