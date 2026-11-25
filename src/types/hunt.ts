import type { Review } from "./review";
import type { AnyRiddle, RiddleAttempt } from "./riddle";
import type { Team } from "./team";
import type { User } from "./user";

export type HuntStatus = "IN_PROGRESS" | "PAUSED" | "COMPLETED"

export type AttemptPlayer = Pick<User, "id" | "firstname" | "lastname"> &
    Partial<Pick<User, "avatarName">>;

export interface TreasureHuntAttempt {
    id: number;
    totalTime?: number | null;
    startedAt: string;
    completedAt?: string | null;
    status: HuntStatus;
    player?: AttemptPlayer;
    treasureHunt: TreasureHunt;
    playerGroup?: Team | null;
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

