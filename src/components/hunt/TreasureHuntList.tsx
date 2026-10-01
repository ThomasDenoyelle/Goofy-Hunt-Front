import type { TreasureHunt } from "../../types/hunt";
import TreasureHuntCard from "./TreasureHuntCard";

interface HuntListProps {
    hunts: TreasureHunt[];
}

export default function TreasureHuntList({hunts}: HuntListProps) {
    return (
        <>
            {hunts.map((hunt) => (
                <TreasureHuntCard
                    key={hunt.id}
                    hunt={hunt}
                />
            ))}
        </>
    )
}