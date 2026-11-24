
import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import type { Team } from "../../types/team";
import { getTeam } from "../../services/teamService";
import UserCard from "../../components/community/UserCard";
import useAuthContext from "../../contexts/useAuthContext";
import UserList from "../../components/community/UserList";
import Loading from "../../components/Loading";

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
            <Loading text="Chargement de la team..." />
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

            <div className="mx-auto flex w-full flex-col gap-8 px-4 pb-8">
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
