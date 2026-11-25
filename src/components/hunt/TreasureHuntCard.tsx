import { Link } from "wouter";
import type { TreasureHunt } from "../../types/hunt";
import ReviewModal from "../review/ReviewModal";
import HuntRatingBadge from "./HuntRatingBadge";
import HuntCreatedAt from "./HuntCreatedAt";

interface HuntCardProps {
    hunt: TreasureHunt
}

export default function TreasureHuntCard({ hunt }: HuntCardProps) {
    return (
        <Link href={`/hunts/${hunt.id}`}>
            <div className="card w-full bg-grey-custom card-sm shadow-sm p-4 font-sans flex-row justify-between gap-3 rounded-xl border border-base-300 bg-base-100 hover:bg-base-200/60">
                <div className="flex gap-3">
                    <div>
                        <i className="fas fa-map-location-dot p-2 bg-primary rounded-xl text-white"></i>
                    </div>

                    <div>
                        <h3>{hunt.title.toUpperCase() || "CHASSE"}</h3>
                        <p>De <span className="text-secondary">{hunt.createdBy.name}</span></p>
                        <HuntCreatedAt createdAt={hunt.createdAt} />
                        <p className="text-sm text-black/70">{hunt.description}</p>
                        <div className="flex flex-wrap gap-2 items-center mt-1">
                            <HuntRatingBadge hunt={hunt} />
                            <span className="flex gap-1 items-center badge badge-success hover:bg-success/50 border-0 transition-all duration-300 text-neutral">
                                <i className="fa-solid fa-puzzle-piece text-success-content"></i>
                                {hunt.riddles.length || 0} énigmes
                            </span>
                            <button
                                className="flex gap-1 items-center badge badge-info hover:bg-info/50 border-0 transition-all duration-300 text-neutral"
                                onClick={() => {
                                    (document.getElementById(`reviews_modal_${hunt.id}`) as HTMLDialogElement).showModal();
                                }}
                                >
                                <i className="fa-solid fa-comment text-info-content"></i>
                                {hunt.reviews.length || 0} avis
                            </button>
                        </div>
                    </div>
                </div>

                <div className="card-actions justify-end">
                    <Link href={`/hunts/${hunt.id}`}>
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </div>
                <ReviewModal hunt={hunt} />
            </div>
        </Link>
    );
}
