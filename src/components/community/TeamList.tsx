import type { Team } from "../../types/team";
import TeamCard from "./TeamCard";

interface TeamListProps{
    teams: Team[];
}

export default function TeamList({ teams }: TeamListProps) {
    return (
        <div className="flex flex-col gap-3 flex-1 min-h-0 overflow-y-auto">
            {
                teams.length > 0 ? (
                teams.map((team) => (
                    <TeamCard
                        key = {team.id}
                        team = {team}
                    />
                ))
                ) : (
                    <p className="py-8 text-center text-sm text-base-content/60">
                        Aucune équipe trouvée.
                    </p>
                )
            }
        </div>
    )
}