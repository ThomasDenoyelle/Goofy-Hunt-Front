import type { TreasureHunt } from "../../types/hunt";

interface HuntCardProps {
    hunt: TreasureHunt
}

export default function TreasureHuntCard({hunt}: HuntCardProps) {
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
                    {hunt.riddles.length}
                </p>
            </div>
        </div>
    )
}