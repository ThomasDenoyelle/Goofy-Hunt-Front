import type { Team } from "../../types/team";
import {Link} from "wouter";
import useAuthContext from "../../contexts/useAuthContext.ts";

interface TeamCardProps {
    team: Team;
}

export default function TeamCard({ team }: TeamCardProps) {
    const {currentUser} = useAuthContext();
    return (
        <Link href={`/teams/${team.id}`} className="card card-side w-full items-center rounded-[14px] border border-base-300 bg-base-200 p-[13px] shadow-none">
            
            <div className="avatar shrink-0">
                <div className="flex h-[43px] w-[43px] items-center justify-center rounded-3xl bg-secondary">
                    <i className="fa-solid fa-users text-base"></i>
                </div>
            </div>

            <div className="card-body min-w-0 flex-1 gap-0 p-0 pl-[13px]">
                <p className="truncate font-sans text-base font-bold">
                    {team.owner.id == currentUser.id && <i className="fa-brands fa-web-awesome"></i>} {team.groupName}
                </p>
            </div>

            <i className="fa-solid fa-chevron-right shrink-0 text-[12px] text-[#888]"></i>
        </Link>
    );
}