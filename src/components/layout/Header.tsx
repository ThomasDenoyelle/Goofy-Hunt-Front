import { useState } from "react";
import { useLocation } from "wouter";

import useAuthContext from "../../contexts/useAuthContext";

export default function Header() {
    const { isAuthenticated, logout } = useAuthContext();
    const [, setLocation] = useLocation();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    async function handleLogout() {
        if (isLoggingOut) return;

        setIsLoggingOut(true);
        try {
            await logout();
            setLocation("/login", { replace: true });
        } finally {
            setIsLoggingOut(false);
            setIsConfirmOpen(false);
        }
    }

    return (
        <header className="relative flex h-17 items-center justify-center bg-primary text-background">
            <span className="rounded-xl bg-base-100 px-5 py-2 text-2xl font-black tracking-[1px] text-black">
                <span className="text-secondary">
                    GOOFY
                </span>{" "}
                HUNT
            </span>

            {isAuthenticated && (
                <button
                    type="button"
                    className="btn btn-circle btn-sm absolute right-4 top-1/2 -translate-y-1/2
                        border-2 border-black bg-base-100 text-black
                        hover:bg-base-200"
                    onClick={() => setIsConfirmOpen(true)}
                    aria-label="Se déconnecter"
                    title="Se déconnecter"
                >
                    <i className="fa-solid fa-right-from-bracket" aria-hidden="true"></i>
                </button>
            )}

            {isConfirmOpen && (
                <div className="modal modal-open" role="dialog" aria-modal="true" aria-labelledby="logout-title">
                    <div className="modal-box w-[calc(100%-2rem)] max-w-sm rounded-3xl border-2 border-black bg-white p-6 text-neutral-900">
                        <h2 id="logout-title" className="mb-2 flex items-center gap-3 text-2xl font-black tracking-tight">
                            <i className="fa-solid fa-right-from-bracket" aria-hidden="true"></i>
                            SE DÉCONNECTER ?
                        </h2>
                        <p className="mb-6 text-sm text-neutral-500">
                            Vous devrez vous reconnecter pour continuer à jouer.
                        </p>

                        <div className="flex gap-3">
                            <button
                                type="button"
                                className="btn flex-1 rounded-full border-2 border-black bg-white font-black text-black hover:bg-neutral-100"
                                onClick={() => setIsConfirmOpen(false)}
                                disabled={isLoggingOut}
                            >
                                ANNULER
                            </button>
                            <button
                                type="button"
                                className="btn flex-1 rounded-full border-2 border-black bg-orange-custom font-black text-black
                                    shadow-[0_4px_0_#000] hover:bg-orange-custom active:shadow-[0_1px_0_#000]"
                                onClick={handleLogout}
                                disabled={isLoggingOut}
                            >
                                {isLoggingOut ? (
                                    <span className="loading loading-spinner loading-sm"></span>
                                ) : (
                                    "SE DÉCONNECTER"
                                )}
                            </button>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="modal-backdrop"
                        onClick={() => !isLoggingOut && setIsConfirmOpen(false)}
                        aria-label="Fermer la modale"
                    ></button>
                </div>
            )}
        </header>
    );
}
