import { Link } from "wouter";
import type { TreasureHunt } from "../../types/hunt";

interface HuntCardProps {
    hunt: TreasureHunt
}

export default function TreasureHuntCard({ hunt }: HuntCardProps) {
    return (
        <Link href={`/hunts/${hunt.id}`}>
            <div className="card w-full bg-grey-custom card-sm shadow-sm p-4 flex-row gap-3 rounded-xl border border-base-300 bg-base-100 hover:bg-base-200/60">
                <div>
                    <i className="fas fa-map-location-dot p-2 bg-primary rounded-xl text-white"></i>
                </div>
                <div> 
                    <h3>{hunt.title.toUpperCase() || "CHASSE"}</h3>
                    <p>De <span className="text-secondary">{hunt.createdBy.name}</span></p>
                    <p>{hunt.description}</p>
                    <p className="flex gap-3 items-center">
                        <span className="flex gap-1 items-center">
                            <i className="fa-solid fa-puzzle-piece text-secondary"></i>
                            {hunt.riddles.length || 0} énigmes
                        </span>
                        <span className="flex gap-1 items-center">
                            <i className="fa-solid fa-comment text-secondary"></i>
                            {hunt.reviews.length || 0} avis
                        </span>
                    </p>
                </div>
            </div>
        </Link>
    );
}