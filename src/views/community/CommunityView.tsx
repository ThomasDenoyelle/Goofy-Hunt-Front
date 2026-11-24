import { useEffect, useRef, useState } from "react";

import { getUsersPage } from "../../services/userService";
import {
    getTeamsPage,
    getTeamsUserMemberOf,
    getTeamsUserOwnerOf,
} from "../../services/teamService";
import { paginateLocally } from "../../services/pagination";

import type { User } from "../../types/user";
import type { Team } from "../../types/team";
import type { SortDirection } from "../../types/hunt";
import NameSortControl from "../../components/common/NameSortControl";
import SearchField from "../../components/SearchField.tsx";
import Loading from "../../components/Loading";
import Pagination from "../../components/common/Pagination";
import TeamList from "../../components/community/TeamList.tsx";
import UserList from "../../components/community/UserList.tsx";
import useAuthContext from "../../contexts/useAuthContext.ts";
import { TeamCreateModal } from "../../components/community/TeamCreateModal.tsx";
import { TeamJoinModal } from "../../components/community/TeamJoinModal.tsx";

type CommunityTab = "users" | "teams";
type TeamTab = "global" | "userTeams";

const SEARCH_DEBOUNCE_MS = 300;

const LOCAL_ITEMS_PER_PAGE = 30;

export default function CommunityView() {
    const [activeTab, setActiveTab] = useState<CommunityTab>("teams");
    const [teamTab, setTeamTab] = useState<TeamTab>("global");

    const { token } = useAuthContext();

    const [users, setUsers] = useState<User[]>([]);
    const [teams, setTeams] = useState<Team[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [order, setOrder] = useState<SortDirection>("asc");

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

        async function loadCommunity() {
            try {
                setLoading(true);
                setError(null);

                if (activeTab === "users") {
                    const result = await getUsersPage(page, debouncedSearch, order);

                    if (cancelled) return;

                    setUsers(result.items);
                    setTeams([]);
                    setTotalPages(result.totalPages);
                } else if (teamTab === "global") {
                    const result = await getTeamsPage(page, debouncedSearch, order);

                    if (cancelled) return;

                    setTeams(result.items);
                    setUsers([]);
                    setTotalPages(result.totalPages);
                } else {
                    if (!token) {
                        setTeams([]);
                        setTotalPages(1);
                        return;
                    }

                    const [ownerOf, memberOf] = await Promise.all([
                        getTeamsUserOwnerOf(token),
                        getTeamsUserMemberOf(token),
                    ]);

                    if (cancelled) return;

                    const query = debouncedSearch.toLowerCase();
                    const myTeams = [...ownerOf, ...memberOf]
                        .filter((team) =>
                            team.groupName.toLowerCase().includes(query)
                        )
                        .sort((a, b) => {
                            const comparison = a.groupName.localeCompare(b.groupName, "fr", { sensitivity: "base" });
                            return order === "asc" ? comparison : -comparison;
                        });

                    const result = paginateLocally(myTeams, page, LOCAL_ITEMS_PER_PAGE);

                    setTeams(result.items);
                    setUsers([]);
                    setTotalPages(result.totalPages);
                }
            } catch (error) {
                if (cancelled) return;

                console.error(error);
                setError("Impossible de charger la communauté.");
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadCommunity();

        return () => {
            cancelled = true;
        };
    }, [activeTab, teamTab, page, debouncedSearch, order, token]);

    const isEmpty =
        activeTab === "users" ? users.length === 0 : teams.length === 0;

    function changeTab(tab: CommunityTab) {
        setActiveTab(tab);
        setPage(1);
    }

    function changeTeamTab(tab: TeamTab) {
        setTeamTab(tab);
        setPage(1);
    }

    function changeOrder(newOrder: SortDirection) {
        setOrder(newOrder);
        setPage(1);
        listRef.current?.scrollTo({ top: 0 });
    }

    function goToPage(newPage: number) {
        setPage(Math.min(Math.max(newPage, 1), totalPages));
        listRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4 pt-4">
            {/* Tabs */}
            <div className="flex gap-1 w-full rounded-xl bg-grey-custom shrink-0">
                <button
                    type="button"
                    className={`tab h-auto flex-1 rounded-xl py-[11px] text-md font-extrabold uppercase transition-colors ${
                        activeTab === "teams"
                            ? "bg-primary text-white"
                            : "bg-transparent text-gray-500"
                    }`}
                    onClick={() => changeTab("teams")}
                >
                    Les teams
                </button>

                <button
                    type="button"
                    className={`tab h-auto flex-1 rounded-xl py-1 text-md font-extrabold uppercase transition-colors ${
                        activeTab === "users"
                            ? "bg-primary text-white"
                            : "bg-transparent text-gray-500"
                    }`}
                    onClick={() => changeTab("users")}
                >
                    Les utilisateurs
                </button>
            </div>

            {/* Team Tabs && Team crud buttons*/}
            { activeTab === "teams" &&
                <div className="flex flex-row max-[340px]:flex-col items-center gap-2 shrink-0">
                    <div className="tabs tabs-box p-1.5">
                        <input
                            type="radio"
                            name="team_tabs"
                            className="tab"
                            aria-label="Toutes les teams"
                            checked={teamTab === "global"}
                            onChange={() => changeTeamTab("global")}
                        />
                        <input
                            type="radio"
                            name="team_tabs"
                            className="tab"
                            aria-label="Mes teams"
                            checked={teamTab === "userTeams"}
                            onChange={() => changeTeamTab("userTeams")}
                        />
                    </div>
                    <div className="flex flex-1 flex-row justify-center items-center">
                        {teamTab === "global" ?
                            (<button className="btn" onClick={()=> {
                                const dialog = document.getElementById("team_join_modal") as HTMLDialogElement;
                                dialog.showModal();
                            }}>Rejoindre</button>)
                            :
                            (<button className="btn" onClick={()=> {
                                const dialog = document.getElementById("team_create_modal") as HTMLDialogElement;
                                dialog.showModal();
                            }}>Créer</button>)
                        }
                        <TeamCreateModal dialogId="team_create_modal" />
                        <TeamJoinModal dialogId="team_join_modal" />
                    </div>
                </div>
            }

            {/* Recherche */}
            <SearchField searchQuery={search} setSearchQuery={setSearch} />

            {/* Tri */}
            <NameSortControl direction={order} onChange={changeOrder} />

            {/* Liste */}
            <section
                ref={listRef}
                className="flex min-h-0 w-full flex-1 flex-col gap-3 overflow-y-auto pb-8"
            >
                {loading ? (
                    <Loading text={activeTab === "users" ? "Chargement des utilisateurs" : "Chargement des teams"} />
                ) : error ? (
                    <div className="alert alert-error">
                        <i className="fa-solid fa-circle-exclamation"></i>
                        <span>{error}</span>
                    </div>
                ) : activeTab === "users" ? (
                    <UserList users={users} />
                ) : (
                    <TeamList teams={teams} />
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
