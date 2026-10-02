import { apiFetch } from "./api";

import type {
    TreasureHunt,
    TreasureHuntAttempt,
} from "../types/hunt";

interface ApiPlatformCollection<T> {
    member?: T[];
    "hydra:member"?: T[];
}


export async function getHunts(): Promise<TreasureHunt[]> {
    const data = await apiFetch<ApiPlatformCollection<TreasureHunt>>(
        "/treasure_hunts"
    );

    return data.member ?? data["hydra:member"] ?? [];
}

export async function getHunt(
    huntId: number
): Promise<TreasureHunt> {
    return apiFetch<TreasureHunt>(
        `/treasure_hunts/${huntId}`
    );
}

export async function getHuntAttempts(): Promise<TreasureHuntAttempt[]> {
    const data = await apiFetch<
        ApiPlatformCollection<TreasureHuntAttempt>
    >("/treasure_hunt_attempts");


    return data.member ?? data["hydra:member"] ?? [];
}