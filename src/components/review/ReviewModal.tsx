import type { TreasureHunt } from "../../types/hunt";
<<<<<<< HEAD
import ReviewList from "./ReviewList";
=======
import ReviewCard from "./ReviewCard";
>>>>>>> f2c098b (feat: add ReviewModal component to display reviews for a treasure hunt)

interface ReviewModalProps {
    hunt: TreasureHunt;
}

export default function ReviewModal({hunt}: ReviewModalProps) {
    return (
        <dialog id={`reviews_modal_${hunt.id}`} className="modal">
            <div className="modal-box max-w-2xl border-2 border-info rounded-3xl">
<<<<<<< HEAD
                <ReviewList hunt={hunt} />
                
=======
                <h3 className="font-bold text-2xl font-title mb-4">Avis pour « { hunt.title } »</h3>
                { hunt.reviews.length === 0 ? (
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
                                key={`${review.id}-${index}`}
                                review={review}
                            />
                        ))}
                    </div>
                )}

>>>>>>> f2c098b (feat: add ReviewModal component to display reviews for a treasure hunt)
                <div className="modal-action">
                    <form method="dialog">
                        <button className="btn btn-ghost rounded-xl">Retour</button>
                    </form>
                </div>
            </div>
        </dialog>
    );
}