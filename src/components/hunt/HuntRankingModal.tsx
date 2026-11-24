import { useEffect } from "react";
import { Link } from "wouter";

import type { TreasureHuntAttempt } from "../../types/hunt";
import { getPublicAvatarUrl } from "../../services/userService";

interface HuntRankingModalProps {
    huntTitle: string;
    attempts: TreasureHuntAttempt[];
    isLoading?: boolean;
    error?: string | null;
    currentUserId?: number | null;
    onClose: () => void;
}

function formatRankingTime(totalTime: number): string {
    const minutes = Math.floor(totalTime / 60);
    const seconds = (totalTime % 60).toFixed(1).replace(".", ",");

    return `${minutes}m ${seconds}s`;
}

function formatCompletedAt(isoDate: string): string {
    const date = new Date(isoDate);

    const day = date.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
    const time = date.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return `${day} à ${time}`;
}

const MEDAL_COLORS = ["text-yellow-custom", "text-gray-400", "text-orange-custom"];

export default function HuntRankingModal({
    huntTitle,
    attempts,
    isLoading = false,
    error = null,
    currentUserId = null,
    onClose,
}: HuntRankingModalProps) {
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
        <div
            className="modal modal-open"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ranking-title"
        >
            <div className="modal-box flex max-h-[80dvh] w-[calc(100%-2rem)] max-w-md flex-col overflow-hidden rounded-3xl border-[3px] border-black bg-cream-custom p-4 text-black">

                {/* HEADER */}
                <div className="mb-3 flex shrink-0 items-center gap-2.5">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-black bg-orange-custom text-base text-cream-custom">
                        <i className="fa-solid fa-trophy" />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h2 id="ranking-title" className="text-lg font-black leading-tight">
                            CLASSEMENT
                        </h2>
                        <p className="truncate text-xs font-bold text-orange-custom">
                            « {huntTitle} »
                        </p>
                    </div>

                    {!isLoading && !error && attempts.length > 0 && (
                        <span className="shrink-0 text-xs font-bold text-black/60">
                            {attempts.length} joueur{attempts.length > 1 ? "s" : ""}
                        </span>
                    )}

                    <button
                        type="button"
                        className="btn btn-circle btn-xs shrink-0 border-2 border-black bg-cream-custom text-black hover:bg-cream-custom"
                        onClick={onClose}
                        aria-label="Fermer"
                    >
                        ×
                    </button>
                </div>

                {/* CONTENU */}
                {isLoading ? (
                    <div className="flex justify-center py-6">
                        <span className="loading loading-spinner loading-md text-secondary" />
                    </div>
                ) : error ? (
                    <p className="py-6 text-center text-sm font-bold text-error">
                        {error}
                    </p>
                ) : attempts.length === 0 ? (
                    <p className="py-6 text-center text-sm italic">
                        <i className="fa-solid fa-ranking-star mb-2 block text-2xl" />
                        Aucun joueur n'a encore terminé cette Goofy Hunt.
                    </p>
                ) : (
                    <ol className="-mx-1 min-h-0 flex-1 space-y-1.5 overflow-y-auto overscroll-contain px-1">
                        {attempts.map((attempt, index) => {
                            const rank = index + 1;
                            const isFirst = rank === 1;
                            const isMe =
                                currentUserId !== null &&
                                attempt.player?.id === currentUserId;

                            const playerName = attempt.player
                                ? `${attempt.player.firstname} ${attempt.player.lastname}`
                                : "Joueur inconnu";

                            return (
                                <li
                                    key={attempt.id}
                                    className={`flex items-center gap-2 rounded-xl border-2 px-2 py-1.5 ${
                                        isFirst ? "bg-primary text-primary-content" : "bg-base-100"
                                    } ${isMe ? "border-orange-custom" : "border-black"}`}
                                >
                                    {/* Rang */}
                                    <span className="flex w-6 shrink-0 justify-center text-sm font-black">
                                        {rank <= 3 ? (
                                            <i
                                                className={`fa-solid fa-medal ${MEDAL_COLORS[rank - 1]}`}
                                                aria-label={`${rank}e`}
                                            />
                                        ) : (
                                            rank
                                        )}
                                    </span>

                                    {/* Avatar */}
                                    {attempt.player ? (
                                        <Link
                                            href={`/users/${attempt.player.id}`}
                                            className="avatar shrink-0"
                                        >
                                            <div className="w-8 rounded-full">
                                                <img
                                                    src={getPublicAvatarUrl(attempt.player.avatarName)}
                                                    alt={`Photo de profil de ${playerName}`}
                                                />
                                            </div>
                                        </Link>
                                    ) : (
                                        <div className="avatar shrink-0">
                                            <div className="w-8 rounded-full">
                                                <img src={getPublicAvatarUrl()} alt="" />
                                            </div>
                                        </div>
                                    )}

                                    {/* Nom + date */}
                                    <div className="min-w-0 flex-1 leading-tight">
                                        {attempt.player ? (
                                            <Link
                                                href={`/users/${attempt.player.id}`}
                                                className="block truncate text-sm font-bold"
                                            >
                                                {playerName}
                                                {isMe && (
                                                    <span className={`ml-1 text-[11px] ${isFirst ? "" : "text-orange-custom"}`}>
                                                        (vous)
                                                    </span>
                                                )}
                                            </Link>
                                        ) : (
                                            <span className="block truncate text-sm font-bold">
                                                {playerName}
                                            </span>
                                        )}

                                        <span className={`block truncate text-[11px] ${isFirst ? "opacity-80" : "text-black/55"}`}>
                                            {attempt.completedAt
                                                ? formatCompletedAt(attempt.completedAt)
                                                : "Date inconnue"}
                                        </span>
                                    </div>

                                    {/* Temps */}
                                    <span
                                        className="badge badge-warning badge-sm shrink-0 gap-1 whitespace-nowrap font-bold"
                                        title={isFirst ? "Meilleur temps" : "Temps réalisé"}
                                    >
                                        <i className="fa-solid fa-stopwatch text-[10px]" />
                                        {formatRankingTime(attempt.totalTime ?? 0)}
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                )}
            </div>

            <button
                type="button"
                className="modal-backdrop"
                onClick={onClose}
                aria-label="Fermer la modale"
            />
        </div>
    );
}