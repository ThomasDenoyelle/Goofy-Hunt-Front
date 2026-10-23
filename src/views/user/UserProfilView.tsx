import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import type { User } from "../../types/user";
import { getUser } from "../../services/userService";

export default function UserProfilView() {
    const [, setLocation] = useLocation();
    const [, params] = useRoute("/users/:id/profil");

    const userId = Number(params?.id);

    const [user, setUser] = useState<User | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadHunt() {
            try {
                setLoading(true);
                setError(null);

                const userData = await getUser(userId);

                if (!userData) {
                    setError(
                        "Cette chasse n'existe pas."
                    );

                    return;
                }

                setUser(userData);
            } catch (error) {
                console.error(error);

                setError(
                    "Impossible de charger la chasse."
                );
            } finally {
                setLoading(false);
            }
        }

        loadHunt();
    }, [userId]);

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
}