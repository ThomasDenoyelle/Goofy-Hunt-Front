import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";

import { getHunt } from "../../services/treasureHuntService";
import { getPublicAvatarUrl } from "../../services/userService";
import type { TeamAttempt } from "../../types/team";

interface TeamHuntResultsProps {
    attempts: TeamAttempt[];
    currentUserId?: number | null;
}

interface HuntResult {
    huntId: number;
    title: string | null;
    ranking: TeamAttempt[];
    inProgressCount: number;
}

const MEDAL_COLORS = ["text-yellow-custom", "text-gray-400", "text-orange-custom"];

function getHuntId(treasureHunt: TeamAttempt["treasureHunt"]): number {
    if (typeof treasureHunt === "string") {
        return Number(treasureHunt.split("/").pop());
    }
    return treasureHunt.id;
}

function formatTime(totalTime: number): string {
    const minutes = Math.floor(totalTime / 60);
    const seconds = (totalTime % 60).toFixed(1).replace(".", ",");

    return `${minutes}m ${seconds}s`;
}

function groupByHunt(attempts: TeamAttempt[]): HuntResult[] {
    const byHunt = new Map<number, HuntResult>();

    for (const attempt of attempts) {
        const huntId = getHuntId(attempt.treasureHunt);
        if (Number.isNaN(huntId)) continue;

        const result = byHunt.get(huntId) ?? {
            huntId,
            title:
                typeof attempt.treasureHunt === "string"
                    ? null
                    : attempt.treasureHunt.title,
            ranking: [],
            inProgressCount: 0,
        };

        if (attempt.status === "COMPLETED" && attempt.totalTime != null) {
            result.ranking.push(attempt);
        } else if (attempt.status !== "COMPLETED") {
            result.inProgressCount++;
        }

        byHunt.set(huntId, result);
    }

    return [...byHunt.values()].map((result) => ({
        ...result,
        ranking: [...result.ranking].sort(
            (a, b) => (a.totalTime ?? 0) - (b.totalTime ?? 0)
        ),
    }));
}

export default function TeamHuntResults({
    attempts,
    currentUserId = null,
}: TeamHuntResultsProps) {
    const results = useMemo(() => groupByHunt(attempts), [attempts]);
    const [titles, setTitles] = useState<Record<number, string>>({});

    useEffect(() => {
        const missingIds = results
            .filter((result) => result.title === null)
            .map((result) => result.huntId);

        if (missingIds.length === 0) return;

        let cancelled = false;

        Promise.allSettled(missingIds.map((id) => getHunt(id))).then(
            (responses) => {
                if (cancelled) return;

                const fetched: Record<number, string> = {};
                responses.forEach((response, index) => {
                    if (response.status === "fulfilled") {
                        fetched[missingIds[index]] = response.value.title;
                    }
                });
                setTitles((previous) => ({ ...previous, ...fetched }));
            }
        );

        return () => {
            cancelled = true;
        };
    }, [results]);

    if (results.length === 0) {
        return (
            <p className="py-6 text-center text-sm italic text-base-content/60">
                <i className="fa-solid fa-map-location-dot mb-2 block text-2xl" />
                Aucune chasse n'a encore été jouée avec cette équipe.
            </p>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            {results.map((result) => {
                const title = result.title ?? titles[result.huntId];

                return (
                    <section
                        key={result.huntId}
                        className="rounded-3xl border-[3px] border-black bg-cream-custom p-4 text-black"
                    >
                        <div className="mb-3 flex items-center gap-2.5">
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-black bg-orange-custom text-base text-cream-custom">
                                <i className="fa-solid fa-trophy" />
                            </div>

                            <Link
                                href={`/hunts/${result.huntId}`}
                                className="min-w-0 flex-1 truncate text-lg font-black leading-tight"
                            >
                                {title ?? `Chasse n° ${result.huntId}`}
                            </Link>

                            {result.inProgressCount > 0 && (
                                <span className="shrink-0 text-xs font-bold text-black/60">
                                    {result.inProgressCount} en cours
                                </span>
                            )}
                        </div>

                        {result.ranking.length === 0 ? (
                            <p className="text-center text-sm italic">
                                Aucun membre n'a encore terminé cette chasse.
                            </p>
                        ) : (
                            <ol className="space-y-1.5">
                                {result.ranking.map((attempt, index) => {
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

                                            <div className="avatar shrink-0">
                                                <div className="w-8 rounded-full">
                                                    <img
                                                        src={getPublicAvatarUrl(attempt.player?.avatarName)}
                                                        alt=""
                                                        className="h-full w-full object-cover"
                                                    />
                                                </div>
                                            </div>

                                            <span className="min-w-0 flex-1 truncate text-sm font-bold">
                                                {playerName}
                                                {isMe && (
                                                    <span className={`ml-1 text-[11px] ${isFirst ? "" : "text-orange-custom"}`}>
                                                        (vous)
                                                    </span>
                                                )}
                                            </span>

                                            <span className="badge badge-warning badge-sm shrink-0 gap-1 whitespace-nowrap font-bold">
                                                <i className="fa-solid fa-stopwatch text-[10px]" />
                                                {formatTime(attempt.totalTime ?? 0)}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ol>
                        )}
                    </section>
                );
            })}
        </div>
    );
}
