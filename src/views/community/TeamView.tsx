import {useEffect, useState} from "react";
import {getTeam, getTeamCode} from "../../services/teamService.ts";
import useAuthContext from "../../contexts/useAuthContext.ts";
import type {Team} from "../../types/team.ts";
import {useLocation, useRoute} from "wouter";
import Loading from "../../components/Loading.tsx";
import UserCard from "../../components/community/UserCard.tsx";
import UserList from "../../components/community/UserList.tsx";
import {TeamDeleteModal} from "../../components/community/TeamDeleteModal.tsx";
import {TeamLeaveModal} from "../../components/community/TeamLeaveModal.tsx";
import TeamHuntResults from "../../components/community/TeamHuntResults.tsx";

type TeamTab = "members" | "results";

export default function TeamView() {
    const [, params] =
        useRoute("/teams/:id");

    const teamId = params?.id;
    const [team, setTeam] = useState<Team | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [code, setCode] = useState<string>("");
    const {token, currentUser} = useAuthContext();
    const [,setLocation] = useLocation();
    const [activeTab, setActiveTab] = useState<TeamTab>("members");

    useEffect(() => {
        async function loadTeam() {
            try {
                setLoading(true);
                setError(null);

                if (!token || !teamId) return;

                const teamData = await getTeam(teamId, token);
                if (teamData.owner.id == currentUser.id) {
                    const code = await getTeamCode(teamData.id.toString(),token)
                    setCode(code);
                }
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

    const crudButtons = () => {
        if (!team) {return;}
        if (team.owner.id == currentUser.id) {
            return (
                <div className="flex flex-row justify-around items-center">
                    <div className="card card-side w-fit items-center rounded-[14px] border border-base-300 bg-base-200 p-[13px] shadow-none">
                        Code : {code}
                    </div>
                    <button className="btn btn-error" onClick={()=> {
                        const dialog = document.getElementById("team_delete_modal") as HTMLDialogElement;
                        dialog.showModal();
                    }}>Supprimer</button>
                    <TeamDeleteModal dialogId="team_delete_modal" groupId={team.id.toString()}/>
                </div>
            )
        } else if (team?.players.filter((user) => user.id == currentUser.id).length > 0) {
            return (
                <div className="flex flex-row justify-start  mr-4 items-center">
                    <button className="btn btn-error" onClick={()=> {
                        const dialog = document.getElementById("team_leave_modal") as HTMLDialogElement;
                        dialog.showModal();
                    }}>Quitter</button>
                    <TeamLeaveModal dialogId="team_leave_modal" groupId={team.id.toString()}/>
                </div>
            )
        } else {
            return;
        }
    }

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

    const isOwner = team.owner.id === currentUser?.id;
    const isMember = isOwner || team.players?.some((user) => user.id === currentUser?.id);

    const tabClass = (tab: TeamTab) =>
        `tab h-auto flex-1 rounded-xl py-[11px] text-md font-extrabold uppercase transition-colors ${
            activeTab === tab ? "bg-primary text-white" : "bg-transparent text-gray-500"
        }`;

    return (
        <div className="flex grow flex-col overflow-y-auto">
            <div className="mb-4 w-full border-b border-base-300 bg-base-200 px-4 py-4 shadow-sm sm:px-8">
                <h1 className="text-center text-3xl font-extrabold uppercase tracking-tight text-base-content">
                    {team.groupName}
                </h1>
            </div>

            <div className="mx-auto flex w-full flex-col gap-8 px-4 pb-4">
                {crudButtons()}

                {isMember && (
                    <div className="flex w-full shrink-0 gap-1 rounded-xl bg-grey-custom" role="tablist">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "members"}
                            className={tabClass("members")}
                            onClick={() => setActiveTab("members")}
                        >
                            Membres
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "results"}
                            className={tabClass("results")}
                            onClick={() => setActiveTab("results")}
                        >
                            Résultats
                        </button>
                    </div>
                )}

                {isMember && activeTab === "results" ? (
                    <TeamHuntResults
                        attempts={team.treasureHuntAttempts ?? []}
                        currentUserId={currentUser?.id}
                    />
                ) : (
                <>
                <section className="flex flex-col gap-3">
                    <h2 className="text-lg font-extrabold">
                        Propriétaire
                    </h2>

                    <UserCard user={team.owner} />
                </section>

                <section className="flex flex-col gap-3">
                    <h2 className="text-lg font-extrabold">
                        Membres ({team.players?.length-1})
                    </h2>

                    {team.players?.length > 0 ? (
                        <UserList users={team.players.filter((user) => user.id !== team.owner.id)} />
                    ) : (
                        <p className="text-sm text-base-content/60">
                            Aucun membre dans cette équipe.
                        </p>
                    )}
                </section>
                </>
                )}
            </div>
        </div>
    );
}