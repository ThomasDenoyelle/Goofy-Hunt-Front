import type { RiddleAttemptResult, SubmitRiddleAttemptData } from "../types/riddle";
import { apiFetch } from "./api";

export async function submitRiddleAttempt(
    data: SubmitRiddleAttemptData,
    token: string
): Promise<RiddleAttemptResult> {
    return apiFetch<RiddleAttemptResult>(
        "/riddle_attempts",
        {
            method: "POST",
            body: JSON.stringify({
                treasureHuntAttempt: `/api/treasure_hunt_attempts/${data.treasureHuntAttemptId}`,
                riddle: `/api/riddles/${data.riddleId}`,
                answer: data.answer,
                solvingTime: data.solvingTime,
            }),
        },
        token
    );
}
