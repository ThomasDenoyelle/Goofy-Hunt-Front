import type { TreasureHunt } from "../../types/hunt";
import type { Review } from "../../types/review";
import ReviewCard from "./ReviewCard";

// Plus récent en premier : par date de l'avis (reviewDate) si l'API la fournit,
// sinon par id (les ids auto-incrémentés suivent l'ordre de création).
function sortByNewest(reviews: Review[]): Review[] {
    return [...reviews].sort((a, b) => {
        if (a.reviewDate && b.reviewDate) {
            return new Date(b.reviewDate).getTime() - new Date(a.reviewDate).getTime();
        }

        return b.id - a.id;
    });
}

interface HuntReviewListProps {
    hunt: TreasureHunt;
    currentUserId?: number;
    onEditReview?: () => void;
    onDeleteReview?: () => void;
}

export default function ReviewList({
    hunt,
    currentUserId,
    onEditReview,
    onDeleteReview,
}: HuntReviewListProps) {
    const sortedReviews = sortByNewest(hunt.reviews);

    return (
        <section className="w-full">

            {/* HEADER */}
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                    Avis pour « { hunt.title } »
                </h2>

                <span className="text-sm text-base-content/60">
                    <span className="font-semibold text-primary">
                        {hunt.reviews.length}
                    </span>{" "}
                    avis
                </span>
            </div>

            {/* REVIEWS */}
            {hunt.reviews.length === 0 ? (
                <div className="rounded-xl bg-base-200 p-5 text-center">
                    <i className="fa-regular fa-comment-dots mb-2 text-3xl text-primary"></i>

                    <p className="text-sm text-base-content/60">
                        Aucun avis pour cette chasse.
                    </p>
                </div>
            ) : (
                <div className="w-full">
                    {sortedReviews.map((review, index) => (
                        <ReviewCard
                            key={review.id ?? `${review.reviewer.id}-${index}`}
                            review={review}
                            isOwner={
                                currentUserId !== undefined &&
                                review.reviewer.id === currentUserId
                            }
                            onEdit={onEditReview}
                            onDelete={onDeleteReview}
                        />
                    ))}
                </div>
            )}

        </section>
    );
}
