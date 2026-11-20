import { useEffect } from "react";

interface DeleteReviewModalProps {
    isLoading: boolean;
    error: string | null;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function DeleteReviewModal({
    isLoading,
    error,
    onConfirm,
    onCancel,
}: DeleteReviewModalProps) {
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape" && !isLoading) {
                onCancel();
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onCancel, isLoading]);

    return (
        <div
            className="modal modal-open"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-review-title"
        >
            <div className="modal-box w-full rounded-3xl border-[3px] border-black bg-cream-custom p-6 text-center text-black">

                <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full border-[3px] border-black bg-error text-2xl text-white">
                    <i className="fa-solid fa-trash" />
                </div>

                <h2 id="delete-review-title" className="mb-2 text-2xl font-black">
                    SUPPRIMER L'AVIS ?
                </h2>

                <p className="mb-5 text-sm font-bold">
                    Cette action est définitive : votre avis sera supprimé de la chasse.
                </p>

                {error && (
                    <p role="alert" className="mb-4 text-sm font-bold text-error">
                        {error}
                    </p>
                )}

                <div className="flex flex-col gap-3">
                    <button
                        type="button"
                        disabled={isLoading}
                        className="btn min-h-12 rounded-[28px] border-[3px] border-black bg-error text-[13px] font-black text-white shadow-[0_4px_0_#000] hover:bg-error active:translate-y-[3px] active:shadow-[0_1px_0_#000] disabled:opacity-60"
                        onClick={onConfirm}
                    >
                        {isLoading ? (
                            <span className="loading loading-spinner loading-sm" />
                        ) : (
                            "SUPPRIMER"
                        )}
                    </button>

                    <button
                        type="button"
                        disabled={isLoading}
                        className="btn min-h-12 rounded-[28px] border-[3px] border-black bg-cream-custom text-[13px] font-black text-orange-custom hover:bg-cream-custom"
                        onClick={onCancel}
                    >
                        ANNULER
                    </button>
                </div>
            </div>

            <button
                type="button"
                className="modal-backdrop"
                onClick={() => !isLoading && onCancel()}
                aria-label="Fermer la modale"
            />
        </div>
    );
}
