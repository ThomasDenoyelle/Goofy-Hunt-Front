import type { TreasureHunt, TreasureHuntAttempt } from "./hunt";
import type { User } from "./user";

export type TeamAttempt = Omit<TreasureHuntAttempt, "treasureHunt" | "riddleAttempts"> & {
    treasureHunt: string | Pick<TreasureHunt, "id" | "title">;
};

export interface Team {
    id: number;
    groupName: string;
    owner: User
    players: User[];
    treasureHuntAttempts?: TeamAttempt[];
}
