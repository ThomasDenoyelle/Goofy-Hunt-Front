import { useRef, useState } from "react";

import type { TreasureHunt } from "../../types/hunt";
import type { Review } from "../../types/review";
import ReviewCard from "./ReviewCard";

const REVIEWS_PER_PAGE = 10;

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
    const sectionRef = useRef<HTMLElement>(null);
    const [page, setPage] = useState(1);

    const sortedReviews = sortByNewest(hunt.reviews);

    const totalPages = Math.max(1, Math.ceil(sortedReviews.length / REVIEWS_PER_PAGE));
    const currentPage = Math.min(page, totalPages);

    const paginatedReviews = sortedReviews.slice(
        (currentPage - 1) * REVIEWS_PER_PAGE,
        currentPage * REVIEWS_PER_PAGE
    );

    function goToPage(newPage: number) {
        setPage(Math.min(Math.max(newPage, 1), totalPages));
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    return (
        <section ref={sectionRef} className="w-full">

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
                    {paginatedReviews.map((review, index) => (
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

            {/* PAGINATION (au-delà de 10 avis) */}
            {sortedReviews.length > REVIEWS_PER_PAGE && (
                <nav
                    className="mt-4 flex items-center justify-center gap-3"
                    aria-label="Pagination des avis"
                >
                    <button
                        type="button"
                        className="btn btn-circle btn-sm border-2 border-black bg-cream-custom text-black hover:bg-cream-custom disabled:opacity-40"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        aria-label="Page précédente"
                    >
                        <i className="fa-solid fa-chevron-left" />
                    </button>

                    <span className="text-sm font-bold">
                        Page {currentPage} / {totalPages}
                    </span>

                    <button
                        type="button"
                        className="btn btn-circle btn-sm border-2 border-black bg-cream-custom text-black hover:bg-cream-custom disabled:opacity-40"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        aria-label="Page suivante"
                    >
                        <i className="fa-solid fa-chevron-right" />
                    </button>
                </nav>
            )}

        </section>
    );
}
