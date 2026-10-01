import type { TreasureHunt, TreasureHuntAttempt } from "../../types/hunt";

interface HuntCardProps {
    hunt: TreasureHunt | TreasureHuntAttempt
}

function isTreasureHuntAttempt(hunt: TreasureHunt | TreasureHuntAttempt): hunt is TreasureHuntAttempt {
    return "status" in hunt;
}

export default function TreasureHuntCard({ hunt }: HuntCardProps) {
    if (isTreasureHuntAttempt(hunt)) {
        return (
            <div className="card w-96 bg-grey-custom card-sm shadow-sm m-4 p-4 flex-row gap-3 flex-1 rounded-xl">
                <div>
                    <i className="fas fa-map-location-dot p-2 bg-primary rounded-xl text-white"></i>
                </div>
                <div> 
                    <h3>{hunt.treasureHunt?.title?.toUpperCase() || "CHASSE"}</h3>
                    <p>De <span className="text-secondary">{hunt.treasureHunt?.createdBy?.name}</span></p>
                    <p>{hunt .treasureHunt?.description}</p>
                    <p className="flex gap-3 items-center">
                        <i className="fa-solid fa-puzzle-piece text-secondary"></i>
                        {hunt.treasureHunt?.riddles?.length || 0} énigmes
                    </p>
                    <span className="badge badge-sm mt-2">{hunt.status}</span>
                </div>
            </div>
        );
    }

    return (
        <div className="card w-96 bg-grey-custom card-sm shadow-sm m-4 p-4 flex-row gap-3 flex-1 rounded-xl">
            <div>
                <i className="fas fa-map-location-dot p-2 bg-primary rounded-xl text-white"></i>
            </div>
            <div> 
                <h3>{hunt.title.toUpperCase()}</h3>
                <p>De <span className="text-secondary">{hunt.createdBy.name}</span></p>
                <p>{hunt.description}</p>
                <p className="flex gap-3 items-center">
                    <i className="fa-solid fa-puzzle-piece text-secondary"></i>
                    {hunt.riddles.length} énigmes
                </p>
            </div>
        </div>
    );
}