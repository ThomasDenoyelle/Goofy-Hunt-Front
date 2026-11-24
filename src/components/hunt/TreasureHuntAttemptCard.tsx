import { Link } from "wouter";
import type { TreasureHuntAttempt } from "../../types/hunt";
import HuntRatingBadge from "./HuntRatingBadge";
import HuntCreatedAt from "./HuntCreatedAt";

interface HuntCardProps {
    huntAttempt: TreasureHuntAttempt;
}

export default function TreasureHuntAttemptCard({ huntAttempt }: HuntCardProps) {
    const riddlesCount = huntAttempt.treasureHunt.riddles.length;
    const attemptsCount = huntAttempt.riddleAttempts?.length ?? 0;

    const progression =
        riddlesCount > 0
            ? Math.round((attemptsCount / riddlesCount) * 100)
            : 0;

    return (
        <Link href={`/hunts/${huntAttempt.treasureHunt.id}`}>
            <div className="card w-full rounded-xl bg-grey-custom p-4 font-sans shadow-sm bg-base-100 hover:bg-base-200/60 border border-base-300">
                <div className="flex gap-3">
                    <div>
                        <i className="fas fa-map-location-dot rounded-xl bg-primary p-2 text-white"></i>
                    </div>

                    <div className="min-w-0">
                        <h3 className="font-bold">
                            {huntAttempt.treasureHunt.title.toUpperCase() ||
                                "CHASSE"}
                        </h3>

                        <p>
                            De {" "}
                            <span className="text-secondary">
                                {huntAttempt.treasureHunt.createdBy.name}
                            </span>
                        </p>

                        <HuntCreatedAt createdAt={huntAttempt.treasureHunt.createdAt} />

                        <p className="text-sm text-black/70">
                            {huntAttempt.treasureHunt.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3">
                            <HuntRatingBadge hunt={huntAttempt.treasureHunt} />

                            <p className="flex items-center gap-3">
                                <i className="fa-solid fa-puzzle-piece text-secondary"></i>
                                {riddlesCount} énigmes
                            </p>
                        </div>

                        {huntAttempt.status === "COMPLETED" ? (
                            <p className="font-semibold text-secondary">
                                Terminée
                            </p>
                        ) : (
                            <p className="font-semibold">
                                {progression} % de progression
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}
