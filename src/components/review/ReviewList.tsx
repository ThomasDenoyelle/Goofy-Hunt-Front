import type { Review } from "../../types/review";
import ReviewCard from "./ReviewCard";

interface HuntReviewListProps {
    reviews: Review[];
}

export default function ReviewList({
    reviews,
}: HuntReviewListProps) {
    return (
        <section className="mt-9 w-full">

            {/* HEADER */}
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                    Avis
                </h2>

                <span className="text-sm text-base-content/60">
                    <span className="font-semibold text-primary">
                        {reviews.length}
                    </span>{" "}
                    avis
                </span>
            </div>

            {/* REVIEWS */}
            {reviews.length === 0 ? (
                <div className="rounded-xl bg-base-200 p-5 text-center">
                    <i className="fa-regular fa-comment-dots mb-2 text-3xl text-primary"></i>

                    <p className="text-sm text-base-content/60">
                        Aucun avis pour cette chasse.
                    </p>
                </div>
            ) : (
                <div className="w-full">
                    {reviews.map((review, index) => (
                        <ReviewCard
                            key={`${review.reviewer.id}-${index}`}
                            review={review}
                        />
                    ))}
                </div>
            )}

            {/* BUTTON */}
            {reviews.length > 0 && (
                <button
                    type="button"
                    className="btn btn-outline btn-primary mt-5 w-full"
                >
                    Voir tous les avis
                </button>
            )}

        </section>
    );
}