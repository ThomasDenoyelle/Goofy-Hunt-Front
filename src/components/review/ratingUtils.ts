export const STAR_VALUES = [1, 2, 3, 4, 5];

export function starIconClass(star: number, rating: number): string {
    if (rating >= star) {
        return "fa-solid fa-star";
    }

    if (rating >= star - 0.5) {
        return "fa-solid fa-star-half-stroke";
    }

    return "fa-regular fa-star";
}

export function formatRating(rating: number): string {
    return rating.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
}
