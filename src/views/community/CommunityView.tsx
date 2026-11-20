import {type ReactNode, useEffect, useState} from "react";

import { getUsers } from "../../services/userService";
import {getTeams, getTeamsUserMemberOf, getTeamsUserOwnerOf} from "../../services/teamService";

import type { User } from "../../types/user";
import type { Team } from "../../types/team";
import useSearchQuery from "../../hooks/useSearchQuery";
import SearchField from "../../components/SearchField.tsx";
import Loading from "../../components/Loading";
import TeamList from "../../components/community/TeamList.tsx";
import UserList from "../../components/community/UserList.tsx";
import useAuthContext from "../../contexts/useAuthContext.ts";
import {TeamCreateModal} from "../../components/community/TeamCreateModal.tsx";
import {TeamJoinModal} from "../../components/community/TeamJoinModal.tsx";

type CommunityTab = "users" | "teams";
type TeamTab = "global" | "userTeams";

export default function CommunityView() {
    const [activeTab, setActiveTab] =
        useState<CommunityTab>("teams");
    const [teamTab, setTeamTab] = useState<TeamTab>("global");

    const { currentUser, token } = useAuthContext();

    const [users, setUsers] = useState<User[]>([]);
    const [teams, setTeams] = useState<Team[]>([]);

     const {searchQuery: userSearchQuery,setSearchQuery: setUserSearchQuery, filteredListFromQuery: filteredUserListFromQuery} = useSearchQuery<User>({
        objectList: users,
        getQuerySubject: (user) => `${user.firstname} ${user.lastname}`
    });

    const {searchQuery: teamSearchQuery,setSearchQuery: setTeamSearchQuery, filteredListFromQuery: filteredTeamListFromQuery} = useSearchQuery<Team>({
        objectList: teams,
        getQuerySubject: (team) => `${team.groupName}`
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadCommunity() {
            try {
                setLoading(true);
                setError(null);
                if (activeTab == "users") {
                    const userData = await getUsers();
                    setUsers(userData);
                } else {
                    if (teamTab == "global") {
                        const teamData = await getTeams();
                        setTeams(teamData);
                    } else {
                        if (!token) {return;}
                        const teamMemberOfData = await getTeamsUserMemberOf(token);
                        const teamOwnerOfData = await getTeamsUserOwnerOf(token);
                        setTeams([...teamOwnerOfData, ...teamMemberOfData]);
                    }
                }
            } catch (error) {
                console.error(error);
                setError("Impossible de charger la communauté.");
            } finally {
                setLoading(false);
            }
        }

        loadCommunity();
    }, [activeTab,teamTab]);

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
            if (teamTab === "global") {
                return <TeamList teams={filteredTeamListFromQuery} />
            } else {
                return <TeamList teams={filteredTeamListFromQuery.filter((team) => team.owner.id == currentUser.id)} />
            }
        }
        return;
    }

    return (
        <main className="min-h-screen px-4 pt-4 pb-24 flex flex-col gap-3 flex-1 overflow-hidden">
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
                        <input type="radio" name="team_tabs" className="tab" aria-label="Toutes les teams" onClick={() => setTeamTab("global")} defaultChecked/>
                        <input type="radio" name="team_tabs" className="tab" aria-label="Mes teams" onClick={() => setTeamTab("userTeams")} checked={teamTab === "userTeams"}/>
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