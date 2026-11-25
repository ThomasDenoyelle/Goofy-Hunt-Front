import type { Team } from "../types/team";
import { apiFetch } from "./api";
import { fetchPage } from "./pagination";
import type { ApiPlatformCollection, PaginatedResult } from "./pagination";
import type { SortDirection } from "../types/hunt";

export async function getTeams(): Promise<Team[]> {
    const data = await apiFetch<ApiPlatformCollection<Team>>(
        "/player_groups"
    )

    return data.member ?? data["hydra:member"] ?? []
}

export async function getTeamsPage(
    page: number,
    search?: string,
    order: SortDirection = "asc"
): Promise<PaginatedResult<Team>> {
    const params = new URLSearchParams({ page: String(page), order });

    if (search) {
        params.set("groupName", search);
    }

    return fetchPage<Team>("/player_groups", params);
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

export async function deleteTeam(groupId: string, token: string): Promise<void> {
    return await apiFetch<void>(
        "/player_groups/" + groupId,
        {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        }
    )
}

export async function addCurrentUserToTeam(groupCode: string, token: string): Promise<void> {
    return await apiFetch<void>(
        "/player_groups/join",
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
        `/player_groups/${groupId}/leave`,
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        }
    )
}

export async function getTeamCode(groupId: string, token: string): Promise<string> {
    const data = await apiFetch<{ groupCode: string }>(
        `/player_groups/${groupId}/groupCode`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        }
    )
    return data.groupCode
}
