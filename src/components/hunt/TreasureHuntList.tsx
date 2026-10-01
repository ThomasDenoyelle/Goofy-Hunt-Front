import type { TreasureHunt } from "../../types/hunt";
import TreasureHuntCard from "./TreasureHuntCard";

interface HuntListProps {
    hunts: TreasureHunt[];
}

export default function TreasureHuntList({hunts}: HuntListProps) {
    return (
        <div className="flex w-full flex-col gap-4">
            {hunts.map((hunt) => (
                <TreasureHuntCard
                    key={hunt.id}
                    hunt={hunt}
                />
            ))}
        </div>
    )
}