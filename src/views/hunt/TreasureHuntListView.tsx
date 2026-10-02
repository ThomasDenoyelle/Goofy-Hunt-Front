import { useEffect, useMemo, useState } from "react";
import type { TreasureHunt, TreasureHuntAttempt } from "../../types/hunt";
import TreasureHuntList from "../../components/hunt/TreasureHuntList";
import TreasureHuntAttemptList from "../../components/hunt/TreasureHuntAttemptList";
import { getHunts, getHuntAttempts } from "../../services/treasureHuntService";

type HuntTab = "ALL" | "IN_PROGRESS" | "COMPLETED";

export default function TreasureHuntListView() {
    const [activeTab, setActiveTab] = useState<HuntTab>("ALL");

    const [hunts, setHunts] = useState<TreasureHunt[]>([]);
    const [huntAttempts, setHuntAttempts] = useState<TreasureHuntAttempt[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                setError(null);

                const [huntsData, attemptsData] = await Promise.all([
                    getHunts(),
                    getHuntAttempts(),
                ]);

                setHunts(huntsData);
                setHuntAttempts(attemptsData);
            } catch (error) {
                console.error(error);

                setError(
                    "Impossible de récupérer les chasses."
                );
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    const filteredAttempts = useMemo(() => {
        if (activeTab === "ALL") {
            return [];
        }

        return huntAttempts.filter(
            (huntAttempt) => huntAttempt.status === activeTab
        );
    }, [activeTab, huntAttempts]);


    const isEmpty =
        activeTab === "ALL"
            ? hunts.length === 0
            : filteredAttempts.length === 0;

    if (loading) {
        return (
            <main className="min-h-screen bg-base-200 px-4 py-8">
                <div className="flex min-h-[60vh] items-center justify-center">
                    <div className="flex flex-col items-center gap-4">
                        <span className="loading loading-spinner loading-lg text-primary"></span>

                        <p className="text-base-content/70">
                            Chargement des chasses...
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="min-h-screen bg-base-200 px-4 py-8">
                <div className="flex min-h-[60vh] items-center justify-center">
                    <div className="card w-full max-w-md bg-base-100 shadow-xl">
                        <div className="card-body items-center text-center">
                            <i className="fa-solid fa-triangle-exclamation text-4xl text-error"></i>

                            <h2 className="card-title">
                                Oups !
                            </h2>

                            <p className="text-base-content/70">
                                {error}
                            </p>

                            <button
                                type="button"
                                className="btn btn-primary mt-2"
                                onClick={() => window.location.reload()}
                            >
                                Réessayer
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-base-200 px-4 py-8">

            {/* HEADER */}
            <header className="mb-8 text-center">
                <h1 className="text-3xl font-bold uppercase">
                    La fantastic liste des
                    <br />
                    <span className="text-primary">
                        Goofy Hunt
                    </span>
                </h1>
            </header>

            <div className="w-full px-4">

                {/* TABS */}
                <div className="mb-4 flex w-full rounded-xl bg-grey-custom p-1.5">

                    <button
                        type="button"
                        className={`tab h-auto flex-1 rounded-xl py-1 text-xs font-extrabold uppercase transition-colors ${
                            activeTab === "ALL"
                                ? "bg-primary text-white"
                                : "bg-transparent text-gray-500"
                        }`}
                        onClick={() => setActiveTab("ALL")}
                    >
                        Tous
                    </button>

                    <button
                        type="button"
                        className={`tab h-auto flex-1 rounded-xl py-1 text-xs font-extrabold uppercase transition-colors ${
                            activeTab === "IN_PROGRESS"
                                ? "bg-primary text-white"
                                : "bg-transparent text-gray-500"
                        }`}
                        onClick={() =>
                            setActiveTab("IN_PROGRESS")
                        }
                    >
                        En cours
                    </button>

                    <button
                        type="button"
                        className={`tab h-auto flex-1 rounded-xl py-[11px] text-xs font-extrabold uppercase transition-colors ${
                            activeTab === "COMPLETED"
                                ? "bg-primary text-white"
                                : "bg-transparent text-gray-500"
                        }`}
                        onClick={() =>
                            setActiveTab("COMPLETED")
                        }
                    >
                        Terminées
                    </button>

                </div>

                {/* LISTE */}
                <section className="flex w-full flex-col gap-4">

                    {isEmpty ? (
                        <div className="w-full">
                            <div className="card w-full bg-base-100 shadow-xl">
                                <div className="card-body items-center text-center">

                                    <i className="fa-solid fa-map text-4xl text-primary"></i>

                                    <h2 className="card-title">
                                        Aucune chasse
                                    </h2>

                                    <p className="text-base-content/70">
                                        Il n'y a aucune chasse dans cette catégorie.
                                    </p>

                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex w-full flex-col gap-4">

                            {activeTab === "ALL" ? (
                                <TreasureHuntList
                                    hunts={hunts}
                                />
                            ) : (
                                <TreasureHuntAttemptList
                                    hunts={filteredAttempts}
                                />
                            )}

                        </div>
                    )}

                </section>

            </div>
        </main>
    );
}