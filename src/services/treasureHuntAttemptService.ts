import { apiFetch } from "./api";

export interface TreasureHuntAttempt {
    id: number;
    status: string;
    startedAt: string;
    completedAt: string | null;
    totalTime: number | null;
}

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