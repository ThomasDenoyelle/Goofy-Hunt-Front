import { apiFetch } from "./api";
import { fetchAllPages, fetchPage } from "./pagination";
import type { PaginatedResult } from "./pagination";

import type {
    HuntSort,
    HuntStatus,
    TreasureHunt,
    TreasureHuntAttempt,
} from "../types/hunt";

export type { PaginatedResult } from "./pagination";

function applySort(params: URLSearchParams, sort?: HuntSort) {
    if (sort) {
        params.set("sort", `${sort.direction === "desc" ? "-" : ""}${sort.field}`);
    }
}

function getSortValue(hunt: TreasureHunt, sort: HuntSort): number {
    switch (sort.field) {
        case "rating":
            return hunt.averageRating ?? 0;
        case "attempts":
            return hunt.attemptCount ?? 0;
        default:
            return new Date(hunt.createdAt).getTime();
    }
}

export function compareHunts(a: TreasureHunt, b: TreasureHunt, sort: HuntSort): number {
    const difference = getSortValue(a, sort) - getSortValue(b, sort);
    const ordered = sort.direction === "asc" ? difference : -difference;

    return ordered !== 0 ? ordered : a.id - b.id;
}

export async function getHunts(): Promise<TreasureHunt[]> {
    return fetchAllPages<TreasureHunt>("/treasure_hunts");
}

export async function getHunt(
    huntId: number
): Promise<TreasureHunt> {
    return apiFetch<TreasureHunt>(
        `/treasure_hunts/${huntId}`
    );
}

export async function getHuntAttempts(
    playerId?: number,
    huntId?: number,
    token?: string
): Promise<TreasureHuntAttempt[]> {
    const params = new URLSearchParams();

    if (playerId !== undefined) {
        params.set("player.id", String(playerId));
    }

    if (huntId !== undefined) {
        params.set("treasureHunt.id", String(huntId));
    }

    const query = params.toString();

    return fetchAllPages<TreasureHuntAttempt>(
        `/treasure_hunt_attempts${query ? `?${query}` : ""}`,
        token
    );
}

export async function getHuntRanking(
    huntId: number,
    token?: string
): Promise<TreasureHuntAttempt[]> {
    const params = new URLSearchParams({
        "treasureHunt.id": String(huntId),
        status: "COMPLETED",
    });

    const attempts = await fetchAllPages<TreasureHuntAttempt>(
        `/treasure_hunt_attempts?${params.toString()}`,
        token
    );

    return attempts
        .filter(
            (attempt) =>
                attempt.status === "COMPLETED" &&
                attempt.totalTime !== null &&
                attempt.totalTime !== undefined
        )
        .sort((a, b) => (a.totalTime ?? 0) - (b.totalTime ?? 0));
}

export async function getHuntsPage(
    page: number,
    search?: string,
    sort?: HuntSort
): Promise<PaginatedResult<TreasureHunt>> {
    const params = new URLSearchParams({ page: String(page) });

    if (search) {
        params.set("title", search);
    }

    applySort(params, sort);

    return fetchPage<TreasureHunt>("/treasure_hunts", params);
}

interface HuntAttemptsPageOptions {
    page: number;
    playerId: number;
    status: HuntStatus;
    search?: string;
    sort?: HuntSort;
    token?: string;
}

export async function getHuntAttemptsPage({
    page,
    playerId,
    status,
    search,
    sort,
    token,
}: HuntAttemptsPageOptions): Promise<PaginatedResult<TreasureHuntAttempt>> {
    const params = new URLSearchParams({
        page: String(page),
        "player.id": String(playerId),
        status,
    });

    if (search) {
        params.set("treasureHunt.title", search);
    }

    applySort(params, sort);

    return fetchPage<TreasureHuntAttempt>("/treasure_hunt_attempts", params, token);
}
