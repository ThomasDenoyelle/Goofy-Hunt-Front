import { useState } from "react";

import useAuthContext from "../../contexts/useAuthContext";
import { createReview, updateReview } from "../../services/reviewService";
import type { Review } from "../../types/review";
import { STAR_VALUES, formatRating, starIconClass } from "./ratingUtils";

const MAX_COMMENT_LENGTH = 500;
const RATING_LABELS = ["Décevant", "Moyen", "Sympa", "Très bien", "Génial !"];

interface ReviewFormProps {
    huntId: number;
    review?: Review;
    onSuccess: (review: Review) => void;
    onCancel: () => void;
}

export default function ReviewForm({
    huntId,
    review,
    onSuccess,
    onCancel,
}: ReviewFormProps) {
    const { token } = useAuthContext();

    const isEditing = review !== undefined;

    const [rating, setRating] = useState(review?.rating ?? 0);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [comment, setComment] = useState(review?.comment ?? "");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    async function handleSubmit(event: React.SyntheticEvent): Promise<void> {
        event.preventDefault();
        setFormError(null);

        if (!token) {
            setFormError("Vous devez être connecté pour laisser un avis.");
            return;
        }

        if (rating === 0) {
            setFormError("Choisissez une note entre une demi-étoile et 5 étoiles.");
            return;
        }

        if (comment.trim().length === 0) {
            setFormError("Écrivez un petit commentaire pour expliquer votre note.");
            return;
        }

        try {
            setIsSubmitting(true);
            const savedReview = review
                ? await updateReview(review.id, rating, comment.trim(), token)
                : await createReview(huntId, rating, comment.trim(), token);

            onSuccess(savedReview);
        } catch (error) {
            console.error(error);
            setFormError("Impossible d'envoyer votre avis. Veuillez réessayer.");
        } finally {
            setIsSubmitting(false);
        }
    }

    const displayedRating = hoveredRating || rating;

    return (
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>

            {/* NOTE */}
            <div className="text-center">
                <span
                    id="rating-label"
                    className="mb-2 block text-lg font-black text-orange-custom"
                >
                    Votre note
                </span>

                <div
                    role="radiogroup"
                    aria-labelledby="rating-label"
                    className="flex justify-center gap-2"
                    onMouseLeave={() => setHoveredRating(0)}
                >
                    {STAR_VALUES.map((star) => (
                        <span
                            key={star}
                            className="relative text-4xl transition-transform duration-100 hover:scale-110"
                        >
                            <i
                                aria-hidden="true"
                                className={`${starIconClass(star, displayedRating)} ${
                                    displayedRating >= star - 0.5
                                        ? "text-orange-custom"
                                        : "text-black/40"
                                }`}
                            />

                            {[star - 0.5, star].map((value) => (
                                <button
                                    key={value}
                                    type="button"
                                    role="radio"
                                    aria-checked={rating === value}
                                    aria-label={`${formatRating(value)} étoile${value > 1 ? "s" : ""}`}
                                    className={`absolute inset-y-0 w-1/2 cursor-pointer ${
                                        value === star ? "right-0" : "left-0"
                                    }`}
                                    onClick={() => setRating(value)}
                                    onMouseEnter={() => setHoveredRating(value)}
                                    onFocus={() => setHoveredRating(value)}
                                    onBlur={() => setHoveredRating(0)}
                                />
                            ))}
                        </span>
                    ))}
                </div>

                <p className="mt-2 h-5 text-sm font-bold">
                    {displayedRating > 0
                        ? `${formatRating(displayedRating)} / 5 · ${RATING_LABELS[Math.ceil(displayedRating) - 1]}`
                        : ""}
                </p>
            </div>

            {/* COMMENTAIRE */}
            <div>
                <label
                    htmlFor="review-comment"
                    className="mb-2 block text-lg font-black text-orange-custom"
                >
                    Votre commentaire
                </label>

                <textarea
                    id="review-comment"
                    name="comment"
                    rows={5}
                    maxLength={MAX_COMMENT_LENGTH}
                    placeholder="Énigmes, ambiance, difficulté… racontez votre expérience !"
                    className="w-full resize-none rounded-2xl border-2 border-black bg-cream-custom px-4 py-3 font-sans text-base font-medium placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-secondary"
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                />

                <p className="mt-1 text-right text-xs font-bold text-black/60">
                    {comment.length} / {MAX_COMMENT_LENGTH}
                </p>
            </div>

            {formError && (
                <p role="alert" className="text-center text-sm font-bold text-error">
                    {formError}
                </p>
            )}

            {/* ACTIONS */}
            <div className="flex flex-col gap-3">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn min-h-12 rounded-[28px] border-[3px] border-black bg-orange-custom text-[13px] font-black text-cream-custom shadow-[0_4px_0_#000] hover:bg-orange-custom active:translate-y-[3px] active:shadow-[0_1px_0_#000] disabled:opacity-60"
                >
                    {isSubmitting ? (
                        <span className="loading loading-spinner loading-sm" />
                    ) : (
                        <>
                            {isEditing ? "ENREGISTRER LES MODIFICATIONS" : "PUBLIER MON AVIS"}
                            <i className="fa-solid fa-paper-plane" />
                        </>
                    )}
                </button>

                <button
                    type="button"
                    disabled={isSubmitting}
                    className="btn min-h-12 rounded-[28px] border-[3px] border-black bg-cream-custom text-[13px] font-black text-orange-custom hover:bg-cream-custom"
                    onClick={onCancel}
                >
                    ANNULER
                </button>
            </div>
        </form>
    );
}
