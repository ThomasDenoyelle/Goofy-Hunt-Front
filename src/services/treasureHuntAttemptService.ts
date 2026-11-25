
import { apiFetch } from "./api";
import type { TreasureHuntAttempt } from "../types/hunt";

export async function createTreasureHuntAttempt(
    huntId: number,
    token: string,
    playerGroupId?: number
): Promise<TreasureHuntAttempt> {
    return apiFetch<TreasureHuntAttempt>(
        "/treasure_hunt_attempts",
        {
            method: "POST",
            body: JSON.stringify({
                treasureHunt: `/api/treasure_hunts/${huntId}`,
                ...(playerGroupId !== undefined && {
                    playerGroup: `/api/player_groups/${playerGroupId}`,
                }),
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


export async function finishTreasureHuntAttempt(
    attemptId: number,
    totalTime: number,
    token: string
): Promise<TreasureHuntAttempt> {
    return apiFetch<TreasureHuntAttempt>(
        `/treasure_hunt_attempts/${attemptId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/merge-patch+json",
            },
            body: JSON.stringify({ totalTime }),
        },
        token
    );
}


export async function pauseTreasureHuntAttempt(
    attemptId: number,
    totalTime: number,
    token: string
): Promise<TreasureHuntAttempt> {
    return apiFetch<TreasureHuntAttempt>(
        `/treasure_hunt_attempts/${attemptId}/pause`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/merge-patch+json",
            },
            body: JSON.stringify({ totalTime }),
        },
        token
    );
}


export async function resumeTreasureHuntAttempt(
    attemptId: number,
    token: string
): Promise<TreasureHuntAttempt> {
    return apiFetch<TreasureHuntAttempt>(
        `/treasure_hunt_attempts/${attemptId}/resume`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/merge-patch+json",
            },
            body: JSON.stringify({}),
        },
        token
    );
}