import { useEffect } from "react";

import type { Review } from "../../types/review";
import ReviewForm from "./ReviewForm";

interface ReviewFormModalProps {
    huntId: number;
    huntTitle: string;
    review?: Review;
    onClose: () => void;
    onCreated: (review: Review) => void;
}

export default function ReviewFormModal({
    huntId,
    huntTitle,
    review,
    onClose,
    onCreated,
}: ReviewFormModalProps) {
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
        <div
            className="modal modal-open"
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-form-title"
        >
            <div className="modal-box relative max-h-[85vh] w-full overflow-y-auto rounded-3xl border-[3px] border-black bg-cream-custom p-6 text-black">

                <button
                    type="button"
                    className="btn btn-circle btn-sm absolute right-3 top-3 border-2 border-black bg-cream-custom text-black hover:rotate-90 hover:bg-cream-custom"
                    onClick={onClose}
                    aria-label="Fermer"
                >
                    ×
                </button>

                <div className="mb-5 text-center">
                    <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full border-[3px] border-black bg-orange-custom text-2xl text-cream-custom">
                        <i className="fa-solid fa-pen-nib" />
                    </div>

                    <h2 id="review-form-title" className="mb-1 text-2xl font-black">
                        {review ? "MODIFIER MON AVIS" : "DONNER MON AVIS"}
                    </h2>

                    <p className="m-0 text-sm font-bold text-orange-custom">
                        « {huntTitle} »
                    </p>
                </div>

                <ReviewForm
                    huntId={huntId}
                    review={review}
                    onSuccess={onCreated}
                    onCancel={onClose}
                />
            </div>

            <button
                type="button"
                className="modal-backdrop"
                onClick={onClose}
                aria-label="Fermer la modale"
            />
        </div>
    );
}
