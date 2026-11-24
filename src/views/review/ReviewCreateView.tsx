import { useEffect, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";

import ReviewForm from "../../components/review/ReviewForm";
import { getHunt, getHuntAttempts } from "../../services/treasureHuntService";
import useAuthContext from "../../contexts/useAuthContext";
import type { TreasureHunt } from "../../types/hunt";

export default function ReviewCreateView() {
    const [, setLocation] = useLocation();
    const [, params] = useRoute("/hunts/:id/reviews/new");
    const huntId = Number(params?.id);

    const [hunt, setHunt] = useState<TreasureHunt | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [hasCompleted, setHasCompleted] = useState(false);

    const { token, currentUser } = useAuthContext();
    const currentUserId = currentUser?.id;

    useEffect(() => {
        if (!huntId) {
            setLoadError("Chasse introuvable.");
            setLoading(false);
            return;
        }

        async function loadHunt() {
            try {
                setHunt(await getHunt(huntId));

                if (token && currentUserId !== undefined) {
                    const attempts = await getHuntAttempts(
                        currentUserId,
                        huntId,
                        token
                    );

                    setHasCompleted(
                        attempts.some((attempt) => attempt.status === "COMPLETED")
                    );
                }
            } catch (error) {
                console.error(error);
                setLoadError("Impossible de charger la chasse.");
            } finally {
                setLoading(false);
            }
        }

        loadHunt();
    }, [huntId, token, currentUserId]);

    function handleSuccess() {
        setIsSubmitted(true);
        setTimeout(() => setLocation(`/hunts/${huntId}`), 1800);
    }

    if (loading) {
        return (
            <main className="flex min-h-full w-full items-center justify-center">
                <span className="loading loading-spinner loading-lg text-secondary" />
            </main>
        );
    }

    if (loadError || !hunt) {
        return (
            <main className="flex min-h-full w-full flex-col items-center justify-center gap-4 p-5 text-center">
                <i className="fa-solid fa-circle-exclamation text-4xl text-secondary" />

                <p className="font-bold text-error">
                    {loadError ?? "Chasse introuvable."}
                </p>

                <Link href="/hunts" className="btn btn-secondary rounded-full font-black">
                    Retour aux chasses
                </Link>
            </main>
        );
    }

    if (!hasCompleted && !isSubmitted) {
        return (
            <main className="flex min-h-full w-full flex-col items-center justify-center gap-4 p-5 text-center">
                <i className="fa-solid fa-lock text-4xl text-secondary" />

                <p className="font-bold">
                    Vous devez terminer cette chasse avant de pouvoir laisser un avis.
                </p>

                <Link
                    href={`/hunts/${huntId}`}
                    className="btn btn-secondary rounded-full font-black"
                >
                    Retour à la chasse
                </Link>
            </main>
        );
    }

    if (isSubmitted) {
        return (
            <main className="flex min-h-0 w-full flex-1 items-center justify-center overflow-y-auto px-4 py-6">
                <section className="my-auto w-full max-w-md rounded-[28px] border-[3px] border-black bg-cream-custom px-5 py-8 text-center">
                    <img
                        src="/img/very-happy-platypus.png"
                        alt="Platypus heureux"
                        className="mx-auto mb-3 h-40 w-40 object-contain"
                    />

                    <h1 className="mb-2 text-2xl font-black text-orange-custom">
                        MERCI !
                    </h1>

                    <p className="text-sm font-bold">
                        Votre avis a bien été publié.
                    </p>
                </section>
            </main>
        );
    }

    return (
        <main className="flex min-h-0 w-full flex-1 overflow-y-auto px-4 py-6 text-black">
            <section className="mx-auto my-auto box-border w-full max-w-md rounded-[28px] border-[3px] border-black bg-cream-custom px-5 py-5">

                <Link
                    href={`/hunts/${huntId}`}
                    className="btn btn-ghost btn-sm mb-3 gap-2 px-0 font-extrabold"
                >
                    <i className="fa-solid fa-arrow-left" />
                    Retour
                </Link>

                <div className="mb-5 text-center">
                    <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full border-[3px] border-black bg-orange-custom text-2xl text-cream-custom">
                        <i className="fa-solid fa-pen-nib" />
                    </div>

                    <h1 className="mb-1 text-2xl font-black">
                        DONNER MON AVIS
                    </h1>

                    <p className="m-0 text-sm font-bold text-orange-custom">
                        « {hunt.title} »
                    </p>
                </div>

                <ReviewForm
                    huntId={huntId}
                    onSuccess={handleSuccess}
                    onCancel={() => setLocation(`/hunts/${huntId}`)}
                />
            </section>
        </main>
    );
}
