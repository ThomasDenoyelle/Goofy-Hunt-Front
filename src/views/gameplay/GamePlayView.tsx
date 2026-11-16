
import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";

import useAuthContext from "../../contexts/useAuthContext";
import { getHunt } from "../../services/treasureHuntService";
import { getTreasureHuntAttempt } from "../../services/treasureHuntAttemptService";

import type { TreasureHunt } from "../../types/hunt";
import type { TreasureHuntAttempt } from "../../types/hunt";

export default function GameplayView() {
    const [, params] = useRoute("/hunts/:id/gameplay/:attemptId");
    const [, setLocation] = useLocation();

    const { token } = useAuthContext();

    const huntId = Number(params?.id);
    const attemptId = Number(params?.attemptId);

    const [hunt, setHunt] = useState<TreasureHunt | null>(null);
    const [attempt, setAttempt] = useState<TreasureHuntAttempt | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!token || !huntId || !attemptId) {
            setError("Informations de partie invalides.");
            setIsLoading(false);
            return;
        }

        async function initializeGameplay() {
            try {
                setIsLoading(true);
                setError(null);

                const [huntData, attemptData] = await Promise.all([
                    getHunt(huntId),
                    getTreasureHuntAttempt(attemptId, token!)
                ]);

                if (attemptData.treasureHunt.id !== huntData.id) {
                    throw new Error("Cette tentative ne correspond pas à cette chasse.");
                }

                setHunt(huntData);
                setAttempt(attemptData);

            } catch (error) {
                console.error(error);
                setError("Impossible de charger votre partie.");
            } finally {
                setIsLoading(false);
            }
        }

        initializeGameplay();

    }, [huntId, attemptId, token]);

    if (isLoading) {
        return (
            <div className="flex flex-1 items-center justify-center">
                <span className="loading loading-spinner loading-lg" />
            </div>
        );
    }

    if (error || !hunt || !attempt) {
        return (
            <div className="flex flex-1 flex-col items-center justify-center gap-4">
                <p className="font-bold text-error">
                    {error ?? "Partie introuvable."}
                </p>

                <button
                    className="btn btn-secondary"
                    onClick={() => setLocation(`/hunts/${huntId}`)}
                >
                    Retour à la chasse
                </button>
            </div>
        );
    }

    return (
        <main className="flex flex-1 flex-col p-4">
            <h1 className="text-2xl font-black">
                {hunt.title}
            </h1>

            <p>Partie n°{attempt.id}</p>
            <p>Statut : {attempt.status}</p>

            {/* Le déroulement des énigmes sera intégré ici */}
        </main>
    );
}
