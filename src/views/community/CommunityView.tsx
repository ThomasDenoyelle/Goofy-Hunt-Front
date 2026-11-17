import {type ReactNode, useEffect, useState} from "react";

import { getUsers } from "../../services/userService";
import { getTeams } from "../../services/teamService";

import type { User } from "../../types/user";
import type { Team } from "../../types/team";
import useSearchQuery from "../../hooks/useSearchQuery";
import SearchField from "../../components/SearchField.tsx";
import Loading from "../../components/Loading";
import TeamList from "../../components/community/TeamList.tsx";
import UserList from "../../components/community/UserList.tsx";

type CommunityTab = "users" | "teams";
type TeamTab = "global" | "userTeams";

export default function CommunityView() {
    const [activeTab, setActiveTab] =
        useState<CommunityTab>("teams");


    const [users, setUsers] = useState<User[]>([]);
    const [teams, setTeams] = useState<Team[]>([]);

     const {searchQuery: userSearchQuery,setSearchQuery: setUserSearchQuery, filteredListFromQuery: filteredUserListFromQuery} = useSearchQuery<User>({
        objectList: users,
        getQuerySubject: (user) => `${user.firstname} ${user.lastname}`
    });

    const {searchQuery: teamSearchQuery,setSearchQuery: setTeamSearchQuery, filteredListFromQuery: filteredTeamListFromQuery} = useSearchQuery<Team>({
        objectList: teams,
        getQuerySubject: (team) => `${team.name}`
    });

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

    function changeTab(tab: CommunityTab) {
        setActiveTab(tab);
    }

    const getContent : () => ReactNode = () => {
        if (loading) {
            return (
                <Loading text="Chargement de users et teams..." />
            )
        } else if (error) {
            return (
                <div className="alert alert-error">
                    <i className="fa-solid fa-circle-exclamation"></i>
                    <span>{error}</span>
                </div>
            );
        } else if (activeTab === "users") {
            return <UserList users={filteredUserListFromQuery} />
        } else if (activeTab === "teams") {
            return <TeamList teams={filteredTeamListFromQuery} />
        }
        return;
    }

    return (
        <main className="min-h-screen px-5 pt-2 pb-24 flex flex-col flex-1 overflow-hidden">
            {/* Tabs */}
            <div className="mb-4 flex gap-1 w-full rounded-xl bg-grey-custom p-1.5 shrink-0">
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

            {/* Team Tabs*/}
            { activeTab === "teams" &&
                <div className="tabs tabs-box">
                    <input type="radio" name="my_tabs_1" className="tab" aria-label="Tab 1" onClick={}/>
                    <input type="radio" name="my_tabs_1" className="tab" aria-label="Tab 2" defaultChecked />
                </div>
            }

            {/* Recherche */}
            {
                activeTab === "users" ?
                    <SearchField searchQuery={userSearchQuery} setSearchQuery={setUserSearchQuery} />
                    :
                    <SearchField searchQuery={teamSearchQuery} setSearchQuery={setTeamSearchQuery} />
            }

            {/* Contenu */}
                {getContent()}

        </main>
    );
}