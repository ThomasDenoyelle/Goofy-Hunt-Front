import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";

import { getHunt, getHuntAttempts, getHuntRanking } from "../../services/treasureHuntService";

import type { TreasureHunt, TreasureHuntAttempt } from "../../types/hunt";
import { deleteReview } from "../../services/reviewService";
import ReviewList from "../../components/review/ReviewList";
import ReviewFormModal from "../../components/review/ReviewFormModal";
import DeleteReviewModal from "../../components/review/DeleteReviewModal";
import JoinHuntModal from "../../components/hunt/JoinHuntModal";
import HuntRankingModal from "../../components/hunt/HuntRankingModal";
import {
    createTreasureHuntAttempt,
    resumeTreasureHuntAttempt,
} from "../../services/treasureHuntAttemptService";
import useAuthContext from "../../contexts/useAuthContext";
import Loading from "../../components/Loading";

export default function TreasureHuntDetailView() {
    const [, setLocation] = useLocation();
    const [, params] = useRoute("/hunts/:id");
    const huntId = Number(params?.id);

    const [hunt, setHunt] = useState<TreasureHunt | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isDeletingReview, setIsDeletingReview] = useState(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    const [isRankingModalOpen, setIsRankingModalOpen] = useState(false);
    const [ranking, setRanking] = useState<TreasureHuntAttempt[]>([]);
    const [isRankingLoading, setIsRankingLoading] = useState(false);
    const [rankingError, setRankingError] = useState<string | null>(null);

    const [isCreatingAttempt, setIsCreatingAttempt] = useState(false);
    const [attemptError, setAttemptError] = useState<string | null>(null);

    const [existingAttempt, setExistingAttempt] = useState<TreasureHuntAttempt | null>(null);

    const [isResuming, setIsResuming] = useState(false);
    const [hasCompletedAttempt, setHasCompletedAttempt] = useState(false);

    const { token, currentUser } = useAuthContext();
    const currentUserId = currentUser?.id ?? null;

    useEffect(() => {
        async function loadHunt() {
            try {
                setLoading(true);
                setError(null);

                const huntData = await getHunt(huntId);

                if (!huntData) {
                    setError("Cette chasse n'existe pas.");
                    return;
                }

                setHunt(huntData);

                if (token && currentUserId !== null) {
                    const attempts = await getHuntAttempts(
                        currentUserId,
                        huntId,
                        token
                    );

                    setHasCompletedAttempt(
                        attempts.some((attempt) => attempt.status === "COMPLETED")
                    );

                    const resumableAttempts = attempts
                        .filter(
                            (attempt) =>
                                attempt.status === "IN_PROGRESS" ||
                                attempt.status === "PAUSED"
                        )
                        .sort(
                            (a, b) =>
                                new Date(b.startedAt).getTime() -
                                new Date(a.startedAt).getTime()
                        );

                    setExistingAttempt(resumableAttempts[0] ?? null);
                } else {
                    setExistingAttempt(null);
                    setHasCompletedAttempt(false);
                }
            } catch (error) {
                console.error(error);
                setError("Impossible de charger la chasse.");
            } finally {
                setLoading(false);
            }
        }

        loadHunt();
    }, [currentUserId, huntId, token]);

    async function handleOpenRanking() {
        setIsRankingModalOpen(true);

        try {
            setIsRankingLoading(true);
            setRankingError(null);

            setRanking(await getHuntRanking(huntId, token ?? undefined));
        } catch (error) {
            console.error(error);
            setRankingError("Impossible de charger le classement.");
        } finally {
            setIsRankingLoading(false);
        }
    }

    async function handleParticipate() {
        if (hasCompletedAttempt) return;

        if (!existingAttempt) {
            setIsRoomModalOpen(true);
            return;
        }

        if (!token || isResuming) return;

        try {
            setIsResuming(true);
            if (existingAttempt.status === "PAUSED") {
                await resumeTreasureHuntAttempt(existingAttempt.id, token);
            }

            setLocation(`/hunts/${huntId}/gameplay/${existingAttempt.id}`);
        } catch (error) {
            console.error("Erreur lors de la reprise :", error);
            setError(
                error instanceof Error
                    ? error.message
                    : "Impossible de récupérer votre partie."
            );
        } finally {
            setIsResuming(false);
        }
    }

    async function handleReviewCreated() {
        setIsReviewModalOpen(false);

        try {
            const huntData = await getHunt(huntId);
            setHunt(huntData);
        } catch (error) {
            console.error(error);
        }
    }

    function closeDeleteModal() {
        setIsDeleteModalOpen(false);
        setDeleteError(null);
    }

    async function handleDeleteReview() {
        if (!userReview || !token) {
            return;
        }

        try {
            setIsDeletingReview(true);
            setDeleteError(null);

            await deleteReview(userReview.id, token);
        } catch (error) {
            console.error(error);
            setDeleteError(
                "Impossible de supprimer votre avis. Veuillez réessayer."
            );
            setIsDeletingReview(false);
            return;
        }

        setIsDeletingReview(false);
        setIsDeleteModalOpen(false);

        try {
            const huntData = await getHunt(huntId);
            setHunt(huntData);
        } catch (error) {
            console.error(error);
        }
    }

    async function startAttempt(playerGroupId?: number) {
        if (!token) {
            setAttemptError("Vous devez être connecté pour participer.");
            return;
        }

        try {
            setIsCreatingAttempt(true);
            setAttemptError(null);

            const attempt = await createTreasureHuntAttempt(
                huntId,
                token,
                playerGroupId
            );

            setIsRoomModalOpen(false);
            setLocation(`/hunts/${huntId}/gameplay/${attempt.id}`);
        } catch (error) {
            console.error(error);
            setAttemptError(
                "Impossible de démarrer la partie. Veuillez réessayer."
            );
        } finally {
            setIsCreatingAttempt(false);
        }
    }

    function handlePlaySolo() {
        return startAttempt();
    }

    function handlePlayWithTeam(teamId: number) {
        return startAttempt(teamId);
    }

    const userReview = hunt?.reviews?.find(
        (review) => review.reviewer?.id === currentUser?.id
    );
    const hasReviewed = userReview !== undefined;

    if (loading) {
        return (
            <Loading text="Chargement..." />
        );
    }

    if (error || !hunt) {
        return (
            <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 gap-4">
                <i className="fa-solid fa-circle-exclamation text-4xl text-secondary"></i>
                <h1 className="text-2xl font-black">Oups !</h1>
                <p className="text-sm font-medium">
                    {error ?? "Chasse introuvable."}
                </p>
                <button
                    type="button"
                    className="btn btn-secondary rounded-full font-black"
                    onClick={() => setLocation("/hunts")}
                >
                    Retour aux chasses
                </button>
            </main>
        );
    }

    return (
        <main className="min-h-0 w-full flex-1 overflow-y-auto px-[18px] py-[18px] text-black">
            {/* Retour */}
            <button
                type="button"
                className="btn btn-ghost btn-sm px-0 mb-4 gap-2 font-extrabold"
                onClick={() => setLocation("/hunts")}
            >
                <i className="fa-solid fa-arrow-left"></i>
                Retour
            </button>

            <h1 className="text-5xl mb-5">{hunt.title}</h1>

            <p className="text-base-content">{hunt.description}</p>

            <button
                type="button"
                className="
                    btn
                    w-full
                    min-h-[58px]
                    my-[18px]
                    border-[3px]
                    border-black
                    rounded-[30px]
                    bg-secondary
                    text-primary-content
                    text-[20px]
                    shadow-[0_4px_0_#000]
                    transition-all
                    duration-100
                    active:translate-y-[3px]
                    active:shadow-[0_1px_0_#000]
                "
                onClick={handleParticipate}
                disabled={hasCompletedAttempt || isResuming}
            >
                {isResuming ? (
                    <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Récupération de votre partie...
                    </>
                ) : hasCompletedAttempt ? (
                    "CHASSE TERMINÉE"
                ) : existingAttempt ? (
                    "REPRENDRE"
                ) : (
                    "DÉMARRER"
                )}
            </button>

            {/* Informations */}
            <section className="grid grid-cols-2 gap-2.5 my-5">
                <div className="card bg-base-100 border-[3px] border-black rounded-[18px]">
                    <div className="card-body p-3.5 flex-row items-center gap-2.5">
                        <i className="fa-solid fa-list-check text-xl text-secondary"></i>
                        <div className="flex flex-col">
                            <strong className="text-xl font-black">
                                {hunt.riddles?.length ?? 0}
                            </strong>
                            <span className="text-[11px] font-bold">
                                Énigmes
                            </span>
                        </div>
                    </div>
                </div>

                <div className="card bg-base-100 border-[3px] border-black rounded-[18px]">
                    <div className="card-body p-3.5 flex-row items-center gap-2.5">
                        <i className="fa-solid fa-users text-xl text-secondary"></i>
                        <div className="flex flex-col">
                            <strong className="text-xl font-black">
                                {hunt.treasureHuntAttempts?.length ?? 0}
                            </strong>
                            <span className="text-[11px] font-bold">
                                Participations
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Classement */}
            <button
                type="button"
                className="btn btn-sm mb-3 h-10 w-full rounded-[28px] border-[3px] border-black bg-orange-custom text-[13px] font-black text-cream-custom hover:bg-orange-custom"
                onClick={handleOpenRanking}
            >
                <i className="fa-solid fa-trophy" />
                VOIR LE CLASSEMENT
            </button>

            {hasCompletedAttempt || hasReviewed ? (
                <button
                    type="button"
                    className="btn mb-4 min-h-12 w-full rounded-[28px] border-[3px] border-black bg-cream-custom text-[13px] font-black text-orange-custom hover:bg-cream-custom"
                    onClick={() => setIsReviewModalOpen(true)}
                >
                    <i className="fa-solid fa-pen-nib" />
                    {hasReviewed ? "MODIFIER L'AVIS" : "ÉCRIRE UN AVIS"}
                </button>
            ) : (
                <p className="mb-4 flex items-center justify-center gap-2 text-center text-sm font-bold text-black/60">
                    <i className="fa-solid fa-lock" />
                    Terminez la chasse pour pouvoir laisser un avis.
                </p>
            )}

            <ReviewList
                hunt={hunt}
                currentUserId={currentUser?.id}
                onEditReview={() => setIsReviewModalOpen(true)}
                onDeleteReview={() => setIsDeleteModalOpen(true)}
            />

            {attemptError && (
                <p className="text-error text-sm font-bold">{attemptError}</p>
            )}

            {isRankingModalOpen && (
                <HuntRankingModal
                    huntTitle={hunt.title}
                    attempts={ranking}
                    isLoading={isRankingLoading}
                    error={rankingError}
                    currentUserId={currentUserId}
                    onClose={() => setIsRankingModalOpen(false)}
                />
            )}

            {isReviewModalOpen && (
                <ReviewFormModal
                    huntId={huntId}
                    huntTitle={hunt.title}
                    review={userReview}
                    onClose={() => setIsReviewModalOpen(false)}
                    onCreated={handleReviewCreated}
                />
            )}

            {isDeleteModalOpen && (
                <DeleteReviewModal
                    isLoading={isDeletingReview}
                    error={deleteError}
                    onConfirm={handleDeleteReview}
                    onCancel={closeDeleteModal}
                />
            )}

            {!existingAttempt && isRoomModalOpen && (
                <JoinHuntModal
                    huntId={huntId}
                    onClose={() => setIsRoomModalOpen(false)}
                    onPlaySolo={handlePlaySolo}
                    onPlayWithTeam={handlePlayWithTeam}
                    isLoading={isCreatingAttempt}
                />
            )}
        </main>
    );
}
