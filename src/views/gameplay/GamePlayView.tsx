
import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";

import useAuthContext from "../../contexts/useAuthContext";
import { getHunt } from "../../services/treasureHuntService";
import { finishTreasureHuntAttempt, getTreasureHuntAttempt, pauseTreasureHuntAttempt } from "../../services/treasureHuntAttemptService";
import { submitRiddleAttempt } from "../../services/riddleAttemptService";

import type { TreasureHunt, TreasureHuntAttempt } from "../../types/hunt";
import useTimer, { formatTime } from "../../hooks/useTimer";
import RiddleRenderer from "../../components/riddle/RiddleRenderer";
import SuccessResult from "../../components/hunt/result/SuccessResult";
import FailureResult from "../../components/hunt/result/FailureResult";

type GameplayStep = "RIDDLE" | "SUCCESS" | "FAILURE";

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

    const [currentRiddleIndex, setCurrentRiddleIndex] = useState(0);
    const [gameplayStep, setGameplayStep] = useState<GameplayStep>("RIDDLE");

    const [lastAnswer, setLastAnswer] = useState<string | null>(null);
    const [lastSolvingTime, setLastSolvingTime] = useState(0);

    // Temps auquel l'énigme actuelle a commencé.
    const [riddleStartSeconds, setRiddleStartSeconds] = useState(0);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionError, setSubmissionError] = useState<string | null>(null);

    const [isFinishing, setIsFinishing] = useState(false);
    const [completionError, setCompletionError] = useState<string | null>(null);

    const [isPausing, setIsPausing] = useState(false);
    const [pauseError, setPauseError] = useState<string | null>(null);

    const { elapsedSeconds, addPenality } = useTimer({
        initialTime: attempt?.totalTime ?? 0,
        isPaused: isLoading || gameplayStep !== "RIDDLE" || isSubmitting,
    });

    const currentRiddle = hunt?.riddles[currentRiddleIndex] ?? null;

    // Chargement de la chasse et de la tentative existante.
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

                setRiddleStartSeconds(attemptData.totalTime ?? 0);

                if (attemptData.treasureHunt.id !== huntData.id) {
                    throw new Error("Cette tentative ne correspond pas à cette chasse.");
                }

                const riddleAttempts = attemptData.riddleAttempts ?? [];

                // Recherche de la première énigme qui n'a pas encore été réussie.
                const nextRiddleIndex = huntData.riddles.findIndex((riddle) =>
                    !riddleAttempts.some(
                        (riddleAttempt) =>
                            riddleAttempt.riddle?.id === riddle.id &&
                            riddleAttempt.isValid
                    )
                );

                setHunt(huntData);
                setAttempt(attemptData);
                setCurrentRiddleIndex(nextRiddleIndex);

                // On démarre directement sur l'énigme à reprendre.
                setGameplayStep("RIDDLE");
            } catch (error) {
                console.error(error);
                setError("Impossible de charger votre partie.");
            } finally {
                setIsLoading(false);
            }
        }

        initializeGameplay();
    }, [huntId, attemptId, token]);

    // Soumission d'une réponse.
    async function handleSubmitAnswer(answer: string) {
        if (!token || !attempt || !currentRiddle || isSubmitting) {
            return;
        }

        try {
            setIsSubmitting(true);
            setSubmissionError(null);
            setLastAnswer(answer);

            const solvingTime = Math.max(
                0,
                elapsedSeconds - riddleStartSeconds
            );

            const result = await submitRiddleAttempt(
                {
                    treasureHuntAttemptId: attempt.id,
                    riddleId: currentRiddle.id,
                    answer,
                    solvingTime,
                },
                token
            );
            setLastSolvingTime(result.solvingTime ?? solvingTime);
            console.log("Validation : ", result.isValid);

            if (result.isValid) {
                setGameplayStep("SUCCESS");
            } else {
                addPenality(currentRiddle.penalityValue);
                setGameplayStep("FAILURE");
            }
        } catch (error) {
            console.error("Erreur lors de la soumission :", error);

            setSubmissionError(
                error instanceof Error ? error.message : String(error)
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    // Réessayer l'énigme après une mauvaise réponse.
    function handleRetry() {
        setSubmissionError(null);
        setGameplayStep("RIDDLE");
    }

    async function handleContinue() {
        if (!hunt || !attempt || isFinishing) return;

        const nextIndex = currentRiddleIndex + 1;

        // Dernière énigme : on termine la partie.
        if (nextIndex >= hunt.riddles.length) {
            try {
                setIsFinishing(true);
                setCompletionError(null);

                const finishedAttempt = await finishTreasureHuntAttempt(
                    attempt.id,
                    elapsedSeconds,
                    token!
                );

                console.log("Tentative terminée :", finishedAttempt);

                setLocation(`/hunts/${huntId}/finished/${attempt.id}`);
            } catch (error) {
                console.error("Erreur lors de la finalisation :", error);

                setCompletionError(
                    error instanceof Error
                        ? error.message
                        : "Impossible de terminer la partie."
                );
            } finally {
                setIsFinishing(false);
            }

            return;
        }

        // Passage à l'énigme suivante.
        setRiddleStartSeconds(elapsedSeconds);
        setCurrentRiddleIndex(nextIndex);

        setLastAnswer(null);
        setLastSolvingTime(0);
        setSubmissionError(null);

        setGameplayStep("RIDDLE");
    }

    async function handlePause() {
        if (!attempt || !token || isPausing) return;
        
        try {
            setIsPausing(true);
            setPauseError(null);

            await pauseTreasureHuntAttempt(
                attempt.id,
                elapsedSeconds,
                token
            );

            setLocation(`/hunts/${huntId}`);
        } catch (error) {
            console.error("Erreur lors de la mise en pause :", error);

            setPauseError(
                error instanceof Error
                    ? error.message
                    : "Impossible de mettre la chasse en pause."
            );
        } finally {
            setIsPausing(false);
        }
    }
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

    // Toutes les énigmes ont été résolues.
    if (!currentRiddle) {
        return (
            <main className="flex flex-1 flex-col items-center justify-center gap-4 p-4">
                <h1 className="text-3xl font-black">
                    Félicitations !
                </h1>

                <p>Tu as terminé toutes les énigmes.</p>

                <p className="font-mono text-xl font-bold">
                    Temps total : {formatTime(elapsedSeconds)}
                </p>

                <button
                    className="btn btn-primary"
                    onClick={() => setLocation(`/hunts/${huntId}`)}
                >
                    Retour à la chasse
                </button>
            </main>
        );
    }

    return (
        <main className="flex flex-1 flex-col p-4 overflow-y-auto">
            <h1 className="text-2xl font-black">
                {hunt.title}
            </h1>

            <section className="flex flex-1 flex-col gap-4">
                <div className="flex items-center justify-between">
                    <p>
                        Énigme {currentRiddleIndex + 1} / {hunt.riddles.length}
                    </p>

                    <div className="text-right">
                        <p className="text-xs opacity-70">
                            Temps total
                        </p>

                        <p className="font-mono font-bold">
                            {formatTime(elapsedSeconds)}
                        </p>
                    </div>
                </div>

                {gameplayStep === "RIDDLE" && (
                    <>
                        <RiddleRenderer
                            riddle={currentRiddle}
                            onSubmit={handleSubmitAnswer}
                            isSubmitting={isSubmitting}
                        />

                        {submissionError && (
                            <p className="text-error">
                                {submissionError}
                            </p>
                        )}
                    </>
                )}

                {gameplayStep === "FAILURE" && (
                    <FailureResult
                        penalityValue={currentRiddle.penalityValue}
                        elapsedTime={formatTime(elapsedSeconds)}
                        onRetry={handleRetry}
                    />
                )}

                {pauseError && (
                    <p className="alert alert-error">
                        {pauseError}
                    </p>
                )}

                {gameplayStep === "SUCCESS" && (
                    <SuccessResult
                        riddle={currentRiddle}
                        answer={lastAnswer}
                        elapsedTime={formatTime(elapsedSeconds)}
                        solvingTime={formatTime(lastSolvingTime)}
                        onPause={handlePause}
                        onContinue={handleContinue}
                    />
                )}

                {isFinishing && (
                    <div className="flex items-center justify-center gap-2">
                        <span className="loading loading-spinner loading-md" />
                        <p className="font-bold">Finalisation de la partie...</p>
                    </div>
                )}

                {completionError && (
                    <p className="text-error font-bold">
                        {completionError}
                    </p>
                )}
            </section>
        </main>
    );
}
