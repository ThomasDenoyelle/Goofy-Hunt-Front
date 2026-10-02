import type { User } from "../../types/user";
import UserCard from "./UserCard";

interface UserListProps {
    users: User[];
}

export default function UserList({ users }: UserListProps) {
    return (
        <div className="flex w-full flex-col gap-4">
            {users.map((user) => (
                <UserCard
                    key={user.id}
                    user={user}
                />
            ))}
        </div>
    )
}