
import { apiFetch } from "./api";
import type { TreasureHuntAttempt } from "../types/hunt";

export async function createTreasureHuntAttempt(
    huntId: number,
    token: string
): Promise<TreasureHuntAttempt> {
    return apiFetch<TreasureHuntAttempt>(
        "/treasure_hunt_attempts",
        {
            method: "POST",
            body: JSON.stringify({
                treasureHunt: `/api/treasure_hunts/${huntId}`,
            }),
        },
        token
    );
}

export async function getTreasureHuntAttempt(
    attemptId: number,
    token: string
): Promise<TreasureHuntAttempt> {
    return apiFetch<TreasureHuntAttempt>(
        `/treasure_hunt_attempts/${attemptId}`,
        {},
        token
    );
}