import { Link } from "wouter";
import type { User } from "../../types/user";
import { getPublicAvatarUrl } from "../../services/userService";

interface UserCardProps {
    user: User;
}

export default function UserCard({ user }: UserCardProps) {
    const avatarUrl = getPublicAvatarUrl(user.avatarName);
    return (
        <Link href={`/users/${user.id}`} className="card card-side w-full items-center rounded-3xl border border-base-300 bg-base-100 p-3 shadow-none hover:bg-base-200/60">
            
            <div className="avatar shrink-0">
                <div className="w-[43px] rounded-full">
                    <img
                        src={avatarUrl}
                        alt={`Photo de profil de ${user.firstname} ${user.lastname}`}
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>

            <div className="card-body min-w-0 flex-1 gap-0 p-0 pl-[13px]">
                <p className="truncate font-sans text-base font-bold">
                    {user.firstname} {user.lastname}
                </p>
            </div>

            <i className="fa-solid fa-chevron-right shrink-0 text-[12px] text-[#888]"></i>
        </Link>
    );
}