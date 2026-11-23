
import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import type { Team } from "../../types/team";
import { getTeam } from "../../services/teamService";
import UserCard from "../../components/community/UserCard";
import useAuthContext from "../../contexts/useAuthContext";
import UserList from "../../components/community/UserList";

export default function TeamDetailView() {
    const [, setLocation] = useLocation();
    const [, params] = useRoute("/teams/:id");
    const { token } = useAuthContext();

    const teamId = Number(params?.id);

    const [team, setTeam] = useState<Team | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadTeam() {
            try {
                setLoading(true);
                setError(null);

                if (!token || !teamId) return;

                const teamData = await getTeam(teamId, token);
                setTeam(teamData);
            } catch (error) {
                console.error(error);
                setError("Impossible de charger cette équipe.");
            } finally {
                setLoading(false);
            }
        }

        loadTeam();
    }, [teamId, token]);

    if (loading) {
        return (
            <section className="flex flex-col gap-3 flex-1 min-h-0">
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <span className="loading loading-spinner loading-lg text-primary"></span>

                    <p className="text-base-content/70">
                        Chargement de la team ...
                    </p>
                </div>
            </div>
            </section>
        );
    }

    if (error || !team) {
        return (
            <div className="flex flex-1 flex-col items-center justify-center gap-4">
                <p className="text-error">
                    {error ?? "Cette équipe n'existe pas."}
                </p>
                <button
                    className="btn btn-primary"
                    onClick={() => setLocation("/community")}
                >
                    Retour à la communauté
                </button>
            </div>
        );
    }

    return (
        <div className="flex grow flex-col overflow-y-auto">
            <div className="mb-8 w-full border-b border-base-300 bg-base-200 px-4 py-8 shadow-sm sm:px-8">
                <h1 className="text-center text-3xl font-extrabold uppercase tracking-tight text-base-content">
                    {team.name}
                </h1>
            </div>

            <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pb-8">
                <section className="flex flex-col gap-3">
                    <h2 className="text-lg font-extrabold">
                        Propriétaire
                    </h2>

                    <UserCard user={team.owner} />
                </section>

                <section className="flex flex-col gap-3">
                    <h2 className="text-lg font-extrabold">
                        Membres ({team.teamates.length})
                    </h2>

                    {team.teamates.length > 0 ? (
                        <UserList users={team.teamates} />
                    ) : (
                        <p className="text-sm text-base-content/60">
                            Aucun membre dans cette équipe.
                        </p>
                    )}
                </section>
            </div>
        </div>
    );
}
