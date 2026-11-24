import type { User } from "../../types/user";
import UserCard from "./UserCard";

interface UserListProps {
    users: User[];
}

export default function UserList({ users }: UserListProps) {
    return (
        <div className="flex flex-col w-full gap-3 flex-1 min-h-0 overflow-y-auto">
            {
                users.length > 0 ? (
                    users.map((user) => (
                        <UserCard
                            key = {user.id}
                            user = {user}
                        />
                    ))
                ) : (
                    <p className="py-8 text-center text-sm text-base-content/60">
                        Aucun utilisateur trouvé.
                    </p>
                )
            }
        </div>
    )
}