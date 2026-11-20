import { apiFetch } from "./api";
import type { Review } from "../types/review";
import { getHunt } from "./treasureHuntService";

export async function getHuntReviews(huntId: number): Promise<Review[]> {
    const hunt = await getHunt(huntId);

    return hunt.reviews ?? [];
}

export async function createReview(
    huntId: number,
    rating: number,
    comment: string,
    token: string
): Promise<Review> {
    return apiFetch<Review>(
        "/reviews",
        {
            method: "POST",
            body: JSON.stringify({
                rating,
                comment,
                treasureHunts: `/api/treasure_hunts/${huntId}`,
            }),
        },
        token
    );
}

export async function updateReview(
    reviewId: number,
    rating: number,
    comment: string,
    token: string
): Promise<Review> {
    return apiFetch<Review>(
        `/reviews/${reviewId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/merge-patch+json",
            },
            body: JSON.stringify({ rating, comment }),
        },
        token
    );
}

export async function deleteReview(
    reviewId: number,
    token: string
): Promise<void> {
    return apiFetch<void>(
        `/reviews/${reviewId}`,
        {
            method: "DELETE",
        },
        token
    );
}