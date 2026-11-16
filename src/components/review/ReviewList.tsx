import type { TreasureHunt } from "../../types/hunt";
import ReviewCard from "./ReviewCard";

interface HuntReviewListProps {
    hunt: TreasureHunt;
}

export default function ReviewList({
    hunt,
}: HuntReviewListProps) {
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
                    {hunt.reviews.map((review, index) => (
                        <ReviewCard
                            key={`${review.reviewer.id}-${index}`}
                            review={review}
                        />
                    ))}
                </div>
            )}

        </section>
    );
}