import { useEffect, useMemo, useState } from "react";

import UserCard from "../../components/community/UserCard";
import TeamCard from "../../components/community/TeamCard";

import { getUsers } from "../../services/userService";
import { getTeams } from "../../services/teamService";

import type { User } from "../../types/user";
import type { Team } from "../../types/team";

type CommunityTab = "users" | "teams";

export default function CommunityView() {
    const [activeTab, setActiveTab] =
        useState<CommunityTab>("users");

    const [search, setSearch] = useState("");

    const [users, setUsers] = useState<User[]>([]);
    const [teams, setTeams] = useState<Team[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadCommunity() {
            try {
                setLoading(true);
                setError(null);

                const [usersData, teamsData] = await Promise.all([
                    getUsers(),
                    getTeams(),
                ]);

                setUsers(usersData);
                setTeams(teamsData);
            } catch (error) {
                console.error(error);
                setError("Impossible de charger la communauté.");
            } finally {
                setLoading(false);
            }
        }

        loadCommunity();
    }, []);

    const filteredUsers = useMemo(() => {
        const query = search.toLowerCase().trim();

        return users.filter((user) => {
            const fullName =
                `${user.firstname} ${user.lastname}`.toLowerCase();

            return fullName.includes(query);
        });
    }, [users, search]);

    const filteredTeams = useMemo(() => {
        const query = search.toLowerCase().trim();

        return teams.filter((team) =>
            team.name.toLowerCase().includes(query)
        );
    }, [teams, search]);

    function changeTab(tab: CommunityTab) {
        setActiveTab(tab);
        setSearch("");
    }

    return (
        <main className="min-h-screen px-5 pt-7 pb-24 flex flex-col flex-1 overflow-hidden">

            {/* Header */}
            <header className="mb-6 shrink-0">
                <h1 className="font-title text-[34px] leading-none font-normal tracking-[-1px] text-center">
                    COMMUNAUTÉ
                </h1>
            </header>

            {/* Tabs */}
            <div className="mb-4 flex w-full rounded-xl bg-grey-custom p-1.5 shrink-0">
                <button
                    type="button"
                    className={`tab h-auto flex-1 rounded-xl py-1 text-xs font-extrabold uppercase transition-colors ${
                        activeTab === "users"
                            ? "bg-primary text-white"
                            : "bg-transparent text-gray-500"
                    }`}
                    onClick={() => changeTab("users")}
                >
                    Les utilisateurs
                </button>

                <button
                    type="button"
                    className={`tab h-auto flex-1 rounded-xl py-[11px] text-xs font-extrabold uppercase transition-colors ${
                        activeTab === "teams"
                            ? "bg-primary text-white"
                            : "bg-transparent text-gray-500"
                    }`}
                    onClick={() => changeTab("teams")}
                >
                    Les teams
                </button>
            </div>

            {/* Recherche */}
            <div className="input input-bordered mb-5 flex w-full items-center gap-3 rounded-[14px] bg-base-200 shrink-0">
                <i className="fa-solid fa-magnifying-glass text-sm text-[#888]"></i>

                <input
                    type="text"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                    placeholder={
                        activeTab === "users"
                            ? "Rechercher un utilisateur..."
                            : "Rechercher une team..."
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

            {/* Contenu */}
            <section className="flex flex-col gap-3 flex-1 min-h-0 overflow-y-auto">

                {loading ? (
                    <div className="flex min-h-[60vh] items-center justify-center">
                        <div className="flex flex-col items-center gap-4">
                            <span className="loading loading-spinner loading-lg text-primary"></span>

                            <p className="text-base-content/70">
                                Chargement des user et teams...
                            </p>
                        </div>
                    </div>
                ) : error ? (
                    <div className="alert alert-error">
                        <i className="fa-solid fa-circle-exclamation"></i>
                        <span>{error}</span>
                    </div>
                ) : activeTab === "users" ? (

                    filteredUsers.length > 0 ? (
                        filteredUsers.map((user) => (
                            <UserCard
                                key={user.id}
                                user={user}
                            />
                        ))
                    ) : (
                        <p className="py-8 text-center text-sm text-base-content/60">
                            Aucun utilisateur trouvé.
                        </p>
                    )

                ) : (

                    filteredTeams.length > 0 ? (
                        filteredTeams.map((team) => (
                            <TeamCard
                                key={team.id}
                                team={team}
                            />
                        ))
                    ) : (
                        <p className="py-8 text-center text-sm text-base-content/60">
                            Aucune team trouvée.
                        </p>
                    )

                )}

            </section>
        </main>
    );
}