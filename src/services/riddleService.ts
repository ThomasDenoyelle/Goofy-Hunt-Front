import type { Riddle } from "../types/riddle";
import { getHunt } from "./treasureHuntService";

export async function getHuntRiddles(huntId: number): Promise<Riddle[]>
{
    const hunt = await getHunt(huntId);

    return hunt.riddles ?? [];
}