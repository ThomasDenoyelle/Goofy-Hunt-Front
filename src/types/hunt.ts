import type { Review } from "./review";
import type { Riddle } from "./riddle";
import type { Team } from "./team";

export type HuntStatus = "IN_PROGRESS" | "PAUSED" | "COMPLETED"

export interface TreasureHuntAttempt {
    id: number;
    totalTime?: number;
    startedAt: Date;
    completedAt?: Date;
    status: HuntStatus;
    treasureHunt: TreasureHunt;
}

export interface TreasureHunt {
    id: number;
    title: string;
    description: string;
    createdBy: Team;
    reviews: Review[];
    treasureHuntAttempts: TreasureHuntAttempt[];
    riddles: Riddle[];
}

