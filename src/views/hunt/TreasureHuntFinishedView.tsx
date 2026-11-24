
import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";

import useAuthContext from "../../contexts/useAuthContext";
import { getTreasureHuntAttempt } from "../../services/treasureHuntAttemptService";
import type { TreasureHuntAttempt } from "../../types/hunt";
import { formatTime } from "../../hooks/useTimer";

export default function TreasureHuntFinishedView() {
    const [, params] = useRoute("/hunts/:id/finished/:attemptId");

    const huntId = Number(params?.id);
    const attemptId = Number(params?.attemptId);

    const { token } = useAuthContext();

    const [attempt, setAttempt] = useState<TreasureHuntAttempt | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!token || !huntId || !attemptId) {
            setError("Informations de partie invalides.");
            setLoading(false);
            return;
        }

        async function loadAttempt() {
            try {
                const attemptData = await getTreasureHuntAttempt(
                    attemptId,
                    token!
                );

                if (
                    attemptData.treasureHunt.id !== huntId ||
                    attemptData.status !== "COMPLETED"
                ) {
                    throw new Error("Cette partie n'est pas terminée.");
                }

                setAttempt(attemptData);
            } catch (error) {
                console.error(error);
                setError("Impossible de récupérer les résultats de la partie.");
            } finally {
                setLoading(false);
            }
        }

        loadAttempt();
    }, [huntId, attemptId, token]);

    if (loading) {
        return (
            <main className="flex min-h-full w-full items-center justify-center">
                <span className="loading loading-spinner loading-lg" />
            </main>
        );
    }

    if (error || !attempt) {
        return (
            <main className="flex min-h-full w-full flex-col items-center justify-center gap-4 p-5 text-center">
                <p className="font-bold text-error">
                    {error ?? "Résultats introuvables."}
                </p>

                <Link
                    href={`/hunts/${huntId}`}
                    className="btn btn-secondary"
                >
                    Retour à la hunt
                </Link>
            </main>
        );
    }

    return (
        <main className="flex min-h-0 w-full flex-1 items-center justify-center overflow-y-auto bg-base-100 px-4 py-6">
            <section className="relative my-auto box-border w-full max-w-md rounded-[28px] border-[3px] border-black bg-cream-custom px-5 py-5 text-center">

                <div className="mx-auto -mt-1 mb-3 flex size-14 items-center justify-center rounded-full border-[3px] border-black bg-orange-custom text-2xl text-cream-custom">
                    <i className="fa-solid fa-trophy" />
                </div>

                <h1 className="mb-2 text-2xl font-black">
                    FIN DE LA HUNT
                </h1>

                <p className="m-0 text-sm font-black text-orange-custom">
                    RÉSULTAT TOTAL
                </p>

                <div className="mx-auto my-3 w-fit rounded-2xl bg-orange-custom px-7 py-2 text-2xl font-black text-cream-custom">
                    {formatTime(attempt.totalTime ?? 0)}
                </div>

                <img
                    src="/img/very-happy-platypus.png"
                    alt="Platypus heureux"
                    className="mx-auto my-2 h-40 w-40 object-contain sm:h-48 sm:w-48"
                />

                <h2 className="my-2 text-2xl font-black text-orange-custom">
                    BRAVO !
                </h2>

                <p className="mb-5 text-sm font-bold">
                    Vous avez réussi la hunt !
                </p>

                <div className="mx-auto flex w-full max-w-xs flex-col gap-3">
                    <Link
                        href={`/hunts/${huntId}/reviews/new`}
                        className="btn min-h-12 rounded-[28px] border-[3px] border-black bg-orange-custom text-[13px] font-black text-cream-custom no-underline hover:bg-orange-custom"
                    >
                        DONNER MON AVIS
                    </Link>

                    <Link
                        href={`/hunts/${huntId}`}
                        className="btn min-h-12 rounded-[28px] border-[3px] border-black bg-cream-custom text-[13px] font-black text-orange-custom no-underline hover:bg-cream-custom"
                    >
                        RETOUR À LA HUNT
                    </Link>
                </div>
            </section>
        </main>
    );
}
