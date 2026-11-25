import { useEffect, useRef, useState } from "react";
import type { HuntSort, TreasureHunt, TreasureHuntAttempt } from "../../types/hunt";
import TreasureHuntList from "../../components/hunt/TreasureHuntList";
import TreasureHuntAttemptList from "../../components/hunt/TreasureHuntAttemptList";
import HuntSortControl from "../../components/hunt/HuntSortControl";
import Pagination from "../../components/common/Pagination";
import {
    compareHunts,
    getHuntsPage,
    getHuntAttemptsPage,
} from "../../services/treasureHuntService";
import useAuthContext from "../../contexts/useAuthContext";
import Loading from "../../components/Loading";

type HuntTab = "ALL" | "IN_PROGRESS" | "COMPLETED";

const SEARCH_DEBOUNCE_MS = 300;

const DEFAULT_SORT: HuntSort = { field: "createdAt", direction: "desc" };

export default function TreasureHuntListView() {
    const [activeTab, setActiveTab] = useState<HuntTab>("ALL");

    const { currentUser, token } = useAuthContext();
    const [hunts, setHunts] = useState<TreasureHunt[]>([]);
    const [huntAttempts, setHuntAttempts] = useState<TreasureHuntAttempt[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [sort, setSort] = useState<HuntSort>(DEFAULT_SORT);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const listRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedSearch(search.trim());
            setPage(1);
        }, SEARCH_DEBOUNCE_MS);

        return () => clearTimeout(timeout);
    }, [search]);

    useEffect(() => {
        let cancelled = false;
        const currentSort: HuntSort = { field: sort.field, direction: sort.direction };

        async function loadData() {
            try {
                setLoading(true);
                setError(null);

                if (activeTab === "ALL") {
                    const result = await getHuntsPage(page, debouncedSearch, currentSort);

                    if (cancelled) return;

                    setHunts(result.items);
                    setHuntAttempts([]);
                    setTotalPages(result.totalPages);
                } else {
                    const options = {
                        page,
                        playerId: currentUser.id,
                        search: debouncedSearch,
                        sort: currentSort,
                        token: token ?? undefined,
                    };

                    const result = activeTab === "IN_PROGRESS"
                        ? await Promise.all([
                            getHuntAttemptsPage({ ...options, status: "IN_PROGRESS" }),
                            getHuntAttemptsPage({ ...options, status: "PAUSED" }),
                        ])
                        : [await getHuntAttemptsPage({ ...options, status: "COMPLETED" })];

                    if (cancelled) return;

                    setHuntAttempts(
                        result
                            .flatMap((response) => response.items)
                            .sort((a, b) => compareHunts(a.treasureHunt, b.treasureHunt, currentSort))
                    );
                    setHunts([]);
                    setTotalPages(Math.max(...result.map((response) => response.totalPages)));
                }
            } catch (error) {
                if (cancelled) return;

                console.error(error);

                setError(
                    "Impossible de récupérer les chasses."
                );
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadData();

        return () => {
            cancelled = true;
        };
    }, [activeTab, page, debouncedSearch, sort.field, sort.direction, currentUser.id, token]);

    const isEmpty =
        activeTab === "ALL"
            ? hunts.length === 0
            : huntAttempts.length === 0;

    function handleTabChange(tab: HuntTab) {
        setActiveTab(tab);
        setPage(1);
    }

    function handleSortChange(newSort: HuntSort) {
        setSort(newSort);
        setPage(1);
        listRef.current?.scrollTo({ top: 0 });
    }

    function goToPage(newPage: number) {
        setPage(Math.min(Math.max(newPage, 1), totalPages));
        listRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }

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
                    onClick={() => handleTabChange("ALL")}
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
                        handleTabChange("IN_PROGRESS")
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
                        handleTabChange("COMPLETED")
                    }
                >
                    Terminées
                </button>

            </div>

            <div className="input input-bordered mb-2 flex w-full items-center gap-3 rounded-[14px] bg-base-200 shrink-0">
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

            <div className="mb-3">
                <HuntSortControl sort={sort} onChange={handleSortChange} />
            </div>

            {/* LISTE */}
            <section
                ref={listRef}
                className="flex min-h-0 w-full flex-1 flex-col gap-4 overflow-y-auto pb-8"
            >

                {loading ? (
                    <Loading text="Chargement des chasses" />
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
                                hunts={hunts}
                            />
                        ) : (
                            <TreasureHuntAttemptList
                                hunts={huntAttempts}
                            />
                        )}

                    </div>
                )}

                {!loading && !error && !isEmpty && (
                    <Pagination
                        currentPage={page}
                        totalPages={totalPages}
                        onPageChange={goToPage}
                    />
                )}

            </section>

        </div>
    );
}
