import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import type { User } from "../../types/user";
import { getPublicAvatarUrl, getUser } from "../../services/userService";
import useAuthContext from "../../contexts/useAuthContext";
import Loading from "../../components/Loading";
import ProfileHero from "../../components/user/ProfileHero";
import ProfileInfoCard from "../../components/user/ProfileInfoCard";
import { PRIMARY_BUTTON } from "../../components/common/buttonStyles";

export default function UserProfilView() {
    const [, setLocation] = useLocation();
    const [, params] = useRoute("/users/:id");
    const [avatarUrl, setAvatarUrl] = useState("");
    const { token } = useAuthContext();

    const userId = Number(params?.id);

    const [user, setUser] = useState<User | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadUser() {
            try {
                setLoading(true);
                setError(null);
                if (!token || !userId) return;
                
                const userData = await getUser(userId, token);

                if (!userData) {
                    setError(
                        "Cette utilisateur n'existe pas."
                    );

                    return;
                }

                setUser(userData);
                setAvatarUrl(getPublicAvatarUrl(userData.avatarName));
            } catch (error) {
                console.error(error);

                setError(
                    "Impossible de charger la chasse."
                );
            } finally {
                setLoading(false);
            }
        }

        loadUser();
    }, [userId, token]);

    if (loading) {
        return (
            <Loading text="Chargement..." />
        );
    }

    if (error || !user) {
        return (
            <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 gap-4">
                <i className="fa-solid fa-circle-exclamation text-4xl text-secondary"></i>

                <h1 className="text-2xl font-black">
                    Oups !
                </h1>

                <p className="text-sm font-medium">
                    {error ?? "Utilisateur introuvable."}
                </p>

                <button
                    type="button"
                    className={`${PRIMARY_BUTTON} max-w-xs`}
                    onClick={() => setLocation("/community")}
                >
                    Retour à la communauté
                </button>
            </main>
        );
    }

    return (
        <main className="min-h-0 w-full flex-1 overflow-y-auto px-[18px] py-[18px] text-black">
            <div className="mx-auto flex w-full max-w-md flex-col gap-5">
                <button
                    type="button"
                    className="btn btn-ghost btn-sm self-start px-0 gap-2 font-extrabold"
                    onClick={() => window.history.back()}
                >
                    <i className="fa-solid fa-arrow-left"></i>
                    Retour
                </button>

                <h1 className="-mt-2 text-5xl">Profil</h1>

                <ProfileHero
                    avatarUrl={avatarUrl}
                    firstname={user.firstname}
                    lastname={user.lastname}
                />

                <ProfileInfoCard
                    items={[
                        { icon: "fa-user", label: "Prénom", value: user.firstname },
                        { icon: "fa-id-card", label: "Nom", value: user.lastname },
                        { icon: "fa-envelope", label: "Email", value: user.email },
                    ]}
                />
            </div>
        </main>
    )
}
