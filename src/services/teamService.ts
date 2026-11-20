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

export async function getTeamsUserMemberOf(token: string): Promise<Team[]> {
    const data = await apiFetch<ApiPlatformCollection<Team>>(
        "/player_groups/member_of",
        {
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        }
    )

    return data.member ?? data["hydra:member"] ?? []
}

export async function getTeamsUserOwnerOf(token: string): Promise<Team[]> {
    const data = await apiFetch<ApiPlatformCollection<Team>>(
        "/player_groups/owner_of",
        {
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        }
    )

    return data.member ?? data["hydra:member"] ?? []
}

export async function getTeam(id: string, token: string): Promise<Team> {
    return apiFetch(
        "/player_groups/" + id,
        {
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        }
    );
}

export async function addTeam(teamName: string, token: string): Promise<Team> {
    return await apiFetch<Team>(
        "/player_groups",
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({
                groupName: teamName,
            })
        }
    )
}

export async function joinTeam(code : string, token : string): Promise<Team> {
    return await apiFetch<Team>(
        "/player_groups/join",
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({
                groupCode: code,
            })
        }
    )
}

export async function addCurrentUserToTeam(groupCode: string, token: string): Promise<void> {
    return await apiFetch<void>(
        "/player-groups/join",
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({
                groupCode: groupCode,
            })
        }
    )
}

export async function leaveTeam(groupId: string, token: string): Promise<void> {
    return await apiFetch<void>(
        `/player-groups/${groupId}/leave`,
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        }
    )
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