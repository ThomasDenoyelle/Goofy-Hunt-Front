import { apiFetch } from "./api";
import type { Review } from "../types/review";
import { getHunt } from "./treasureHuntService";

export async function getHuntReviews(huntId: number): Promise<Review[]> {
    const hunt = await getHunt(huntId);

    return hunt.reviews ?? [];
}