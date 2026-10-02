import type { Team } from "../../types/team";
import TeamCard from "./TeamCard";

interface TeamListProps{
    teams: Team[];
}

export default function TeamList({ teams }: TeamListProps) {
    return (
        <div className="flex w-full flex-col gap-4">
            {teams.map((team) => (
                <TeamCard
                    key = {team.id}
                    team = {team}
                    />
            ))}
        </div>
    )
}