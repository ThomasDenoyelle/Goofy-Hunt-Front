import {useEffect, useState} from "react";
import {getTeam} from "../../services/teamService.ts";
import useAuthContext from "../../contexts/useAuthContext.ts";
import type {Team} from "../../types/team.ts";
import {useRoute} from "wouter";

export default function TeamView() {
    const [, params] =
        useRoute("/teams/:id");

    const teamId = params?.id;
    const [team, setTeam] = useState<Team | null>(null);
    const [loading, setLoading] = useState(false);
    const {token} = useAuthContext();

    useEffect(() => {
        async function loadTeam() {
            setLoading(true);
            if (!token || !teamId) {return;}
            const teamData = await getTeam(teamId, token)
            setTeam(teamData)
            setLoading(false);
        }
        loadTeam();
    },[])
    return (
        <main className="min-h-screen px-4 pt-4 pb-24 flex flex-col gap-3 flex-1 overflow-hidden">
        {
            loading     ?
                <div className="flex w-52 flex-col gap-4">
                    <div className="flex items-center gap-4">
                        <div className="skeleton h-16 w-16 shrink-0 rounded-full"></div>
                        <div className="flex flex-col gap-4">
                            <div className="skeleton h-4 w-20"></div>
                            <div className="skeleton h-4 w-28"></div>
                        </div>
                    </div>
                    <div className="skeleton h-32 w-full"></div>
                </div>
                :
                <div>
                    <h1>
                        {team?.groupName}
                    </h1>
                </div>
        }
    </main>
)
}