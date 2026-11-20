import { useEffect, useMemo, useState } from "react";
import type { TreasureHunt, TreasureHuntAttempt } from "../../types/hunt";
import TreasureHuntList from "../../components/hunt/TreasureHuntList";
import TreasureHuntAttemptList from "../../components/hunt/TreasureHuntAttemptList";
import { getHunts, getHuntAttempts } from "../../services/treasureHuntService";
import useAuthContext from "../../contexts/useAuthContext";

type HuntTab = "ALL" | "IN_PROGRESS" | "COMPLETED";

export default function TreasureHuntListView() {
    const [activeTab, setActiveTab] = useState<HuntTab>("ALL");

    const { currentUser, token } = useAuthContext();
    const [hunts, setHunts] = useState<TreasureHunt[]>([]);
    const [huntAttempts, setHuntAttempts] = useState<TreasureHuntAttempt[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState("");

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                setError(null);

                const [huntsData, attemptsData] = await Promise.all([
                    getHunts(),
                    getHuntAttempts(currentUser.id, undefined, token ?? undefined),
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
    }, [currentUser.id, token]);

    const filteredHunts = useMemo(() => {
        const query = search.toLowerCase().trim();

        return hunts.filter((hunt) =>
            hunt.title.toLowerCase().includes(query)
        );
    }, [hunts, search]);

    const filteredAttempts = useMemo(() => {
        if (activeTab === "ALL") {
            return [];
        }
        const query = search.toLowerCase().trim();

        return huntAttempts.filter((huntAttempt) => 
            huntAttempt.status === activeTab
            && huntAttempt.treasureHunt.title.toLowerCase().includes(query)
        );
    }, [activeTab, huntAttempts, search]);

    const isEmpty =
        activeTab === "ALL"
            ? filteredHunts.length === 0
            : filteredAttempts.length === 0;

    return (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 pt-2">

            {/* TABS */}
            <div className="mb-2 flex w-full rounded-xl bg-grey-custom p-1.5">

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

            <div className="input input-bordered mb-5 flex w-full items-center gap-3 rounded-[14px] bg-base-200 shrink-0">
                <i className="fa-solid fa-magnifying-glass text-sm text-[#888]"></i>

                <input
                    type="text"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                    placeholder={
                        activeTab === "ALL"
                            ? "Rechercher une hunt..."
                            : activeTab === "IN_PROGRESS"
                            ? "Rechercher une hunt en cours..."
                            : "Rechercher une hunt terminée..."
                    }
                    className="grow bg-transparent text-sm outline-none"
                />

                {search && (
                    <button
                        type="button"
                        onClick={() => setSearch("")}
                        aria-label="Effacer"
                        className="btn btn-ghost btn-circle btn-xs"
                    >
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                )}
            </div>

            {/* LISTE */}
            <section className="flex min-h-0 w-full flex-1 flex-col gap-4 overflow-y-auto pb-8">

                {loading ? (

                    <div className="flex flex-col items-center justify-center py-12">
                        <span className="loading loading-spinner loading-lg text-primary"></span>

                        <p className="mt-4 text-sm text-base-content/70">
                            Chargement des chasses...
                        </p>
                    </div>

                ) : error ? (

                    <div className="alert alert-error">
                        <i className="fa-solid fa-triangle-exclamation"></i>

                        <span>
                            {error}
                        </span>
                    </div>

                ) : isEmpty ? (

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
                                hunts={filteredHunts}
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
    );
}