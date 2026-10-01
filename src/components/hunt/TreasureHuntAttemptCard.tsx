import type { TreasureHuntAttempt } from "../../types/hunt";

interface HuntCardProps {
    huntAttempt: TreasureHuntAttempt
}

export default function TreasureHuntAttemptCard({ huntAttempt }: HuntCardProps) {
    return (
        <div className="card w-full bg-grey-custom card-sm shadow-sm p-4 flex-row gap-3 rounded-xl">
            <div>
                <i className="fas fa-map-location-dot p-2 bg-primary rounded-xl text-white"></i>
            </div>
            <div> 
                <h3>{huntAttempt.treasureHunt.title.toUpperCase() || "CHASSE"}</h3>
                <p>De <span className="text-secondary">{huntAttempt.treasureHunt.createdBy.name}</span></p>
                <p>{huntAttempt.treasureHunt.description}</p>
                <p className="flex gap-3 items-center">
                    <i className="fa-solid fa-puzzle-piece text-secondary"></i>
                    {huntAttempt.treasureHunt.riddles.length || 0} énigmes
                </p>
                {huntAttempt.status  === "COMPLETED" ? (
                        <p>
                        Terminée
                        </p>
                    ) : (
                        <p>
                            {Math.round(
                                ((huntAttempt.riddleAttempts?.length ?? 0) /
                                    huntAttempt.treasureHunt.riddles.length) * 100
                            )} % de progression
                        </p>
                    )}
            </div>
        </div>
    );
}