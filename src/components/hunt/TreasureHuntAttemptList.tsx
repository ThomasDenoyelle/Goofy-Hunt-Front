import type { TreasureHuntAttempt } from "../../types/hunt";
import TreasureHuntAttemptCard from "./TreasureHuntAttemptCard";

interface HuntListProps {
    hunts: TreasureHuntAttempt[];
}

export default function TreasureHuntAttemptList({hunts}: HuntListProps) {
    return (
        <div className="flex w-full flex-col gap-4">
            {hunts.map((huntAttempt) => (
                <TreasureHuntAttemptCard
                    key={huntAttempt.id}
                    huntAttempt={huntAttempt}
                />
            ))}
        </div>
    )
}