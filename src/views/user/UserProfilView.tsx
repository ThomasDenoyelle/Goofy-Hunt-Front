import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import type { User } from "../../types/user";
import { getUser } from "../../services/userService";
import useAuthContext from "../../contexts/useAuthContext";

const API_URL = "http://localhost:8000";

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
                if (userData.avatarName) {
                    setAvatarUrl(`${API_URL}/uploads/avatars/${userData.avatarName}`);
                } else {
                    setAvatarUrl("/img/default_avatar.png");
                }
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
            <main className="min-h-screen flex flex-col items-center justify-center gap-3">
                <span className="loading loading-spinner loading-lg text-secondary"></span>

                <p className="font-bold">
                    Chargement...
                </p>
            </main>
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
                    className="btn btn-secondary rounded-full font-black"
                    onClick={() => setLocation("/community")}
                >
                    Retour à la communauté
                </button>
            </main>
        );
    }

    return (
        <div className="grow flex flex-col">
            <div className="w-full bg-base-200 border-b border-base-300 py-8 px-4 sm:px-8 mb-8 shadow-sm">
                <h1 className="text-3xl font-extrabold tracking-tight text-base-content text-center uppercase">
                    Profil de {user.firstname} {user.lastname}
                </h1>
            </div>

            <div className="hero">
                <div className="hero-content flex-col lg:flex-row-reverse gap-6 sm:gap-12 w-full max-w-5xl px-4 lg:py-16 py-4">
                    
                    <div className="flex justify-center items-center">
                        <div className="relative">
                            <div className="avatar">
                                <div className="w-56 sm:w-72 aspect-square rounded-full shadow-lg overflow-hidden ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                                    <img
                                        className="w-full h-full object-cover"
                                        alt={`Avatar de ${user.firstname}`}
                                        src={avatarUrl}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full max-w-xl bg-base-100 border-2 border-base-300 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4 gap-2 flex flex-col">
                        <div>
                            <label className="block text-lg font-bold text-secondary mb-1">Prénom</label>
                            <input
                                type="text"
                                value={user.firstname}
                                disabled
                                className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                            />
                        </div>

                        <div>
                            <label className="block text-lg font-bold text-secondary mb-1">Nom</label>
                            <input
                                type="text"
                                value={user.lastname}
                                disabled
                                className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                            />
                        </div>

                        <div>
                            <label className="block text-lg font-bold text-secondary mb-1">Email</label>
                            <input
                                type="email"
                                value={user.email}
                                disabled
                                className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}