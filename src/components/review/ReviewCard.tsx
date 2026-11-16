import { Link } from "wouter";
import type { Review } from "../../types/review";

interface ReviewProps {
    review: Review;
}

export default function ReviewCard({ review }: ReviewProps) {
    return (
        <article className="border-b border-base-300 py-4 last:border-b-0">

            {/* HEADER */}
            <div className="flex items-center gap-3">

                <div className="avatar placeholder">
                    <Link href={`/users/${review.reviewer.id}`} className="flex h-[42px] w-[42px] hover:scale-90 transition-all duration-200 items-center justify-center rounded-full bg-primary text-white">
                        <span className="text-sm font-bold">
                            {review.reviewer.firstname.charAt(0).toUpperCase()}
                        </span>
                    </Link>
                </div>

                <div>
                    <p className="mb-1 font-bold">
                        De {review.reviewer.firstname}{" "}
                        {review.reviewer.lastname}
                    </p>

                    <div className="flex gap-[3px] text-xs text-primary">
                        {Array.from(
                            { length: 5 },
                            (_, index) => (
                                <i
                                    key={index}
                                    className={
                                        index < review.rating
                                            ? "fa-solid fa-star"
                                            : "fa-regular fa-star"
                                    }
                                />
                            )
                        )}
                    </div>
                </div>

            </div>

            <p className="mt-3 leading-[1.4]">
                {review.comment}
            </p>

        </article>
    );
}