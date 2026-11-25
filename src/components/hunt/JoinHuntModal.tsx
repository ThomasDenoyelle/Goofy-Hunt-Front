import { useEffect, useState } from "react";

import useAuthContext from "../../contexts/useAuthContext";
import {
    getTeamsUserMemberOf,
    getTeamsUserOwnerOf,
} from "../../services/teamService";
import type { Team } from "../../types/team";

interface JoinHuntModalProps {
    huntId: number;
    onClose: () => void;
    onPlaySolo: () => void;
    onPlayWithTeam: (teamId: number) => void;
    isLoading: boolean;
}

type JoinStep = "choice" | "team";

export default function JoinHuntModal({
    huntId,
    onClose,
    onPlaySolo,
    onPlayWithTeam,
    isLoading,
}: JoinHuntModalProps) {
    const { token, currentUser } = useAuthContext();

    const [step, setStep] = useState<JoinStep>("choice");
    const [teams, setTeams] = useState<Team[]>([]);
    const [isTeamsLoading, setIsTeamsLoading] = useState(false);
    const [teamsError, setTeamsError] = useState<string | null>(null);
    const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null);

    useEffect(() => {
        if (step !== "team" || !token) return;

        let cancelled = false;

        async function loadTeams(authToken: string) {
            try {
                setIsTeamsLoading(true);
                setTeamsError(null);

                const [owned, memberOf] = await Promise.all([
                    getTeamsUserOwnerOf(authToken),
                    getTeamsUserMemberOf(authToken),
                ]);

                const uniqueTeams = [...owned, ...memberOf].filter(
                    (team, index, all) =>
                        all.findIndex((t) => t.id === team.id) === index
                );

                if (!cancelled) setTeams(uniqueTeams);
            } catch (error) {
                console.error(error);
                if (!cancelled) {
                    setTeamsError("Impossible de charger vos équipes.");
                }
            } finally {
                if (!cancelled) setIsTeamsLoading(false);
            }
        }

        loadTeams(token);

        return () => {
            cancelled = true;
        };
    }, [step, token]);

    function handleBack() {
        setStep("choice");
        setSelectedTeamId(null);
    }

    function handleStartWithTeam() {
        if (selectedTeamId === null) return;
        onPlayWithTeam(selectedTeamId);
    }

    return (
        <div className="modal modal-open" role="dialog" aria-modal="true" aria-labelledby="join-hunt-title">

            <div className="modal-box relative w-full max-h-[70vh] overflow-y-auto p-8
                        rounded-3xl border-2 border-black bg-white text-neutral-900">

                <button
                    type="button"
                    className="btn btn-circle btn-sm absolute right-3 top-3
                        border-2 border-black bg-white text-black
                        hover:bg-neutral-100 hover:rotate-90"
                    onClick={onClose}
                    aria-label="Fermer"
                >
                    ×
                </button>

                {step === "team" && (
                    <button
                        type="button"
                        className="btn btn-ghost btn-sm mb-2 gap-2 px-0 font-extrabold"
                        onClick={handleBack}
                        disabled={isLoading}
                    >
                        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                        Retour
                    </button>
                )}

                <h2
                    id="join-hunt-title"
                    className="mb-2 flex items-center gap-3 text-3xl font-black tracking-tight"
                >
                    {step === "choice" ? "PARTICIPER" : "CHOISIR UNE ÉQUIPE"}
                    <i className="fas fa-users"></i>
                </h2>

                <p className="mb-7 text-sm text-neutral-500">
                    Chasse n° {huntId}
                </p>

                {step === "choice" ? (
                    <div className="flex flex-col gap-4">

                        <button
                            type="button"
                            className="btn btn-lg w-full rounded-full border-2 border-black
                                bg-orange-custom text-black font-black
                                shadow-[0_4px_0_#000]
                                hover:bg-orange-custom
                                active:shadow-[0_1px_0_#000]"
                            onClick={onPlaySolo}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    CRÉATION DE LA PARTIE...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-user" aria-hidden="true"></i>
                                    JOUER EN SOLO
                                </>
                            )}
                        </button>

                        <div className="flex items-center gap-4 text-xs font-extrabold text-neutral-400">
                            <span className="h-px flex-1 bg-neutral-300"></span>
                            OU
                            <span className="h-px flex-1 bg-neutral-300"></span>
                        </div>

                        <button
                            type="button"
                            className="btn btn-lg w-full rounded-full border-2 border-black
                                bg-cream-custom text-black font-black
                                shadow-[0_4px_0_#000]
                                hover:bg-cream-custom
                                active:shadow-[0_1px_0_#000]"
                            onClick={() => setStep("team")}
                            disabled={isLoading}
                        >
                            <i className="fas fa-users" aria-hidden="true"></i>
                            JOUER EN EQUIPE
                        </button>

                    </div>
                ) : (
                    <div className="flex flex-col gap-4">

                        {isTeamsLoading ? (
                            <div className="flex items-center justify-center gap-2 py-6 text-sm font-bold">
                                <span className="loading loading-spinner loading-sm"></span>
                                Chargement de vos équipes...
                            </div>
                        ) : teamsError ? (
                            <p className="text-error text-sm font-bold">{teamsError}</p>
                        ) : teams.length === 0 ? (
                            <p className="py-4 text-center text-sm font-bold text-neutral-500">
                                Vous ne faites partie d'aucune équipe pour le moment.
                            </p>
                        ) : (
                            <ul className="flex flex-col gap-2" role="radiogroup" aria-label="Vos équipes">
                                {teams.map((team) => {
                                    const isSelected = team.id === selectedTeamId;
                                    const isOwner = team.owner?.id === currentUser?.id;

                                    return (
                                        <li key={team.id}>
                                            <button
                                                type="button"
                                                role="radio"
                                                aria-checked={isSelected}
                                                className={`flex w-full items-center justify-between gap-3
                                                    rounded-2xl border-2 border-black px-4 py-3 text-left
                                                    transition-colors
                                                    ${isSelected ? "bg-orange-custom" : "bg-white hover:bg-neutral-100"}`}
                                                onClick={() => setSelectedTeamId(team.id)}
                                                disabled={isLoading}
                                            >
                                                <span className="flex flex-col">
                                                    <span className="font-black">{team.groupName}</span>
                                                    <span className="text-xs font-bold text-neutral-600">
                                                        {team.players?.length ?? 0} membre(s)
                                                        {isOwner && " · Propriétaire"}
                                                    </span>
                                                </span>
                                                {isSelected && (
                                                    <i className="fa-solid fa-check" aria-hidden="true"></i>
                                                )}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}

                        <button
                            type="button"
                            className="btn btn-lg w-full rounded-full border-2 border-black
                                bg-orange-custom text-black font-black
                                shadow-[0_4px_0_#000]
                                hover:bg-orange-custom
                                active:shadow-[0_1px_0_#000]"
                            onClick={handleStartWithTeam}
                            disabled={selectedTeamId === null || isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    CRÉATION DE LA PARTIE...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-play" aria-hidden="true"></i>
                                    DÉMARRER LA PARTIE
                                </>
                            )}
                        </button>

                    </div>
                )}
            </div>

            <button
                type="button"
                className="modal-backdrop"
                onClick={onClose}
                aria-label="Fermer la modale"
            ></button>

        </div>
    );
}
