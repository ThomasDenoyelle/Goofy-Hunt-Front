import { useMemo, useState } from "react";
import type { TreasureHunt, TreasureHuntAttempt } from "../types/hunt";
import TreasureHuntCard from "../components/hunt/TreasureHuntCard";

type HuntTab = "ALL" | "IN_PROGRESS" | "COMPLETED";

interface HuntListProps {
    hunts: (TreasureHunt | TreasureHuntAttempt)[]
}

export default function TreasureHuntListView({hunts}: HuntListProps) {
    const [activeTab, setActiveTab] = useState<HuntTab>("ALL");

    const filteredHunts = useMemo(() => {
        const uniqueHunts = [...new Set(hunts)];

        if (activeTab === "ALL") {
            return uniqueHunts;
        }

        return uniqueHunts.filter((hunt) => {
            if ("status" in hunt) {
                return hunt.status === activeTab;
            }
            
            return false;
        });
    }, [hunts, activeTab]);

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

            {/* TABS */}
            <div className="flex justify-center mb-8">
                <div role="tablist" className="tabs tabs-boxed">

                    <button
                        type="button"
                        role="tab"
                        className={`tab ${
                            activeTab === "ALL"
                                ? "tab-active"
                                : ""
                        }`}
                        onClick={() => setActiveTab("ALL")}
                    >
                        Tous
                    </button>

                    <button
                        type="button"
                        role="tab"
                        className={`tab ${
                            activeTab === "IN_PROGRESS"
                                ? "tab-active"
                                : ""
                        }`}
                        onClick={() => setActiveTab("IN_PROGRESS")}
                    >
                        En cours
                    </button>

                    <button
                        type="button"
                        role="tab"
                        className={`tab ${
                            activeTab === "COMPLETED"
                                ? "tab-active"
                                : ""
                        }`}
                        onClick={() => setActiveTab("COMPLETED")}
                    >
                        Fini
                    </button>

                </div>
            </div>

            {/* LISTE */}
            <section className="flex flex-wrap justify-center gap-6">

                {filteredHunts.length === 0 ? (
                    <div className="flex w-full justify-center">
                        <div className="card bg-base-100 shadow-xl">
                            <div className="card-body items-center text-center">

                                <i className="fa-solid fa-map text-4xl text-primary"></i>

                                <h2 className="card-title">
                                    Aucune chasse
                                </h2>

                                <p className="text-base-content/70">
                                    Il n'y a aucune chasse dans cette
                                    catégorie.
                                </p>

                            </div>
                        </div>
                    </div>
                ) : (
                    filteredHunts.map((hunt) => (
                        <TreasureHuntCard
                            key={hunt.id}
                            hunt={hunt}
                        />
                    ))
                )}

            </section>

        </main>
    );

    
}