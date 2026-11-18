import { Link } from "wouter";
import type { Team } from "../../types/team";

interface TeamCardProps {
    team: Team;
}

export default function TeamCard({ team }: TeamCardProps) {
    return (
        <Link href={`/teams/${team.id}`} className="card card-side w-full items-center rounded-[14px] border border-base-300 bg-base-100 p-[13px] shadow-none hover:bg-base-200/60">     
            <div className="avatar shrink-0">
                <div className="flex h-[43px] w-[43px] items-center justify-center rounded-3xl bg-secondary">
                    <i className="fa-solid fa-users text-base"></i>
                </div>
            </div>

            <div className="card-body min-w-0 flex-1 gap-0 p-0 pl-[13px]">
                <h3 className="truncate text-[14px] font-extrabold">
                    {team.groupName}
                </h3>
            </div>

            <i className="fa-solid fa-chevron-right shrink-0 text-[12px] text-[#888]"></i>
        </Link>
    );
}