import { apiFetch } from "./api";

import type {
    HuntStatus,
    TreasureHunt,
    TreasureHuntAttempt,
} from "../types/hunt";

interface ApiPlatformView {
    next?: string;
    last?: string;
    "hydra:next"?: string;
    "hydra:last"?: string;
}

interface ApiPlatformCollection<T> {
    member?: T[];
    "hydra:member"?: T[];
    totalItems?: number;
    "hydra:totalItems"?: number;
    view?: ApiPlatformView;
    "hydra:view"?: ApiPlatformView;
}

export interface PaginatedResult<T> {
    items: T[];
    totalItems: number;
    totalPages: number;
}

async function fetchPage<T>(
    endpoint: string,
    params: URLSearchParams,
    token?: string
): Promise<PaginatedResult<T>> {
    const query = params.toString();

    const data = await apiFetch<ApiPlatformCollection<T>>(
        `${endpoint}${query ? `?${query}` : ""}`,
        {},
        token
    );

    const items = data.member ?? data["hydra:member"] ?? [];
    const totalItems =
        data.totalItems ?? data["hydra:totalItems"] ?? items.length;

    const view = data.view ?? data["hydra:view"];
    const last = view?.last ?? view?.["hydra:last"];
    const lastPage = last
        ? Number(new URLSearchParams(last.split("?")[1] ?? "").get("page"))
        : 1;

    return {
        items,
        totalItems,
        totalPages: lastPage || 1,
    };
}

const MAX_PAGES = 100;

async function fetchAllPages<T>(
    endpoint: string,
    token?: string
): Promise<T[]> {
    const items: T[] = [];
    let nextEndpoint: string | undefined = endpoint;
    let pageCount = 0;

    while (nextEndpoint && pageCount < MAX_PAGES) {
        const data: ApiPlatformCollection<T> = await apiFetch<
            ApiPlatformCollection<T>
        >(nextEndpoint, {}, token);

        items.push(...(data.member ?? data["hydra:member"] ?? []));

        const view = data.view ?? data["hydra:view"];
        const next = view?.next ?? view?.["hydra:next"];

        nextEndpoint = next
            ? next.replace(/^https?:\/\/[^/]+/, "").replace(/^\/api/, "")
            : undefined;

        pageCount++;
    }

    return items;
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
    search?: string
): Promise<PaginatedResult<TreasureHunt>> {
    const params = new URLSearchParams({ page: String(page) });

    if (search) {
        params.set("title", search);
    }

    return fetchPage<TreasureHunt>("/treasure_hunts", params);
}

interface HuntAttemptsPageOptions {
    page: number;
    playerId: number;
    status: HuntStatus;
    search?: string;
    token?: string;
}

export async function getHuntAttemptsPage({
    page,
    playerId,
    status,
    search,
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

    return fetchPage<TreasureHuntAttempt>("/treasure_hunt_attempts", params, token);
}
