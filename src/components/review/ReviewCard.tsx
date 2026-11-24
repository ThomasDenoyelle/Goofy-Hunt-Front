import { Link } from "wouter";
import type { Review } from "../../types/review";
import { getPublicAvatarUrl } from "../../services/userService";

interface ReviewProps {
    review: Review;
    isOwner?: boolean;
    onEdit?: () => void;
    onDelete?: () => void;
}

function formatReviewDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function closeMenu() {
    (document.activeElement as HTMLElement | null)?.blur();
}

export default function ReviewCard({
    review,
    isOwner = false,
    onEdit,
    onDelete,
}: ReviewProps) {
    return (
        <article className="border-b border-base-300 py-4 font-sans last:border-b-0">

            {/* HEADER */}
            <div className="flex items-start justify-between gap-3">

                <div className="flex items-center gap-3">

                    <div className="avatar shrink-0">
                        <Link href={`/users/${review.reviewer.id}`} className="block h-[42px] w-[42px] overflow-hidden rounded-full hover:scale-90 transition-all duration-200">
                            <img
                                src={getPublicAvatarUrl(review.reviewer.avatarName)}
                                alt={`Photo de profil de ${review.reviewer.firstname} ${review.reviewer.lastname}`}
                                className="h-full w-full object-cover"
                            />
                        </Link>
                    </div>

                    <div>
                        <p className="mb-1 font-bold">
                            De {review.reviewer.firstname}{" "}
                            {review.reviewer.lastname}
                        </p>

                        <div className="flex items-center gap-2">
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

                            {review.reviewDate && (
                                <time
                                    dateTime={review.reviewDate}
                                    className="text-xs text-base-content/60"
                                >
                                    · {formatReviewDate(review.reviewDate)}
                                </time>
                            )}
                        </div>
                    </div>

                </div>

                {/* MENU (uniquement pour l'auteur de l'avis) */}
                {isOwner && (
                    <div className="dropdown dropdown-end">
                        <button
                            type="button"
                            tabIndex={0}
                            className="btn btn-ghost btn-circle btn-sm"
                            aria-label="Options de l'avis"
                            aria-haspopup="menu"
                        >
                            <i className="fa-solid fa-ellipsis-vertical" />
                        </button>

                        <ul
                            tabIndex={0}
                            role="menu"
                            className="dropdown-content menu z-10 mt-1 w-44 rounded-2xl border-2 border-black bg-cream-custom p-2 text-black shadow-lg"
                        >
                            <li>
                                <button
                                    type="button"
                                    role="menuitem"
                                    className="font-bold"
                                    onClick={() => {
                                        closeMenu();
                                        onEdit?.();
                                    }}
                                >
                                    <i className="fa-solid fa-pen" />
                                    Modifier
                                </button>
                            </li>

                            <li>
                                <button
                                    type="button"
                                    role="menuitem"
                                    className="font-bold text-error"
                                    onClick={() => {
                                        closeMenu();
                                        onDelete?.();
                                    }}
                                >
                                    <i className="fa-solid fa-trash" />
                                    Supprimer
                                </button>
                            </li>
                        </ul>
                    </div>
                )}

            </div>

            <p className="mt-3 leading-[1.4]">
                {review.comment}
            </p>

        </article>
    );
}
