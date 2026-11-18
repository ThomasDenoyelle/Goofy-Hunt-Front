import type { Review } from "./review";
import type { AnyRiddle, RiddleAttempt } from "./riddle";
import type { Team } from "./team";

export type HuntStatus = "IN_PROGRESS" | "PAUSED" | "COMPLETED"

export interface TreasureHuntAttempt {
    id: number;
    totalTime?: number | null;
    startedAt: string;
    completedAt?: number | null;
    status: HuntStatus;
    treasureHunt: TreasureHunt;
    riddleAttempts?: RiddleAttempt[];
}

export interface TreasureHunt {
    id: number;
    title: string;
    description: string;
    createdBy: Team;
    reviews: Review[];
    treasureHuntAttempts: TreasureHuntAttempt[];
    riddles: AnyRiddle[];
}

