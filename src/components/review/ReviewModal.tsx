import type { TreasureHunt } from "../../types/hunt";
import ReviewList from "./ReviewList";

interface ReviewModalProps {
    hunt: TreasureHunt;
}

export default function ReviewModal({hunt}: ReviewModalProps) {
    return (
        <dialog id={`reviews_modal_${hunt.id}`} className="modal">
            <div className="modal-box max-w-2xl border-2 border-info rounded-3xl">
                <ReviewList hunt={hunt} />
                
                <div className="modal-action">
                    <form method="dialog">
                        <button className="btn btn-ghost rounded-xl">Retour</button>
                    </form>
                </div>
            </div>
        </dialog>
    );
}