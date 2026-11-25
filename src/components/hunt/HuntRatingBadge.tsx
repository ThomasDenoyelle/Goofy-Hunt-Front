import type { TreasureHunt } from "../../types/hunt";

interface HuntRatingBadgeProps {
    hunt: TreasureHunt;
}

function getAverageRating(hunt: TreasureHunt): number | null {
    if (hunt.averageRating !== undefined) {
        return hunt.averageRating;
    }

    const reviews = hunt.reviews ?? [];
    if (reviews.length === 0) {
        return null;
    }

    const total = reviews.reduce((sum, review) => sum + review.rating, 0);

    return Math.round((total / reviews.length) * 10) / 10;
}

export default function HuntRatingBadge({ hunt }: HuntRatingBadgeProps) {
    const averageRating = getAverageRating(hunt);

    return (
        <span
            className="flex items-center gap-1 badge badge-warning border-0 font-bold text-neutral"
            title={averageRating === null ? "Aucun avis" : "Note moyenne"}
        >
            <i className="fa-solid fa-star text-[10px]"></i>
            {averageRating === null
                ? "–"
                : averageRating.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
        </span>
    );
}
