import { STAR_VALUES, formatRating, starIconClass } from "./ratingUtils";

interface StarRatingProps {
    rating: number;
    className?: string;
}

export default function StarRating({ rating, className = "" }: StarRatingProps) {
    return (
        <div
            className={`flex gap-[3px] ${className}`}
            role="img"
            aria-label={`${formatRating(rating)} sur 5`}
        >
            {STAR_VALUES.map((star) => (
                <i key={star} className={starIconClass(star, rating)} />
            ))}
        </div>
    );
}
