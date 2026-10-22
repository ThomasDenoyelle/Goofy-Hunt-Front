import { useState } from "react";
import useAuthContext from "../../contexts/useAuthContext";
import { updateUserProfile } from "../../services/userService";

export default function MeProfilEditView() {
    const { currentUser, getAvatarUrl, token } = useAuthContext();
    
    const [firstnameInput, setFirstnameInput] = useState(currentUser?.firstname || "");
    const [lastnameInput, setLastnameInput] = useState(currentUser?.lastname || "");
    const [emailInput, setEmailInput] = useState(currentUser?.email || "");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!currentUser || !token) return;
        setIsLoading(true);

        try {
            await updateUserProfile(currentUser.id, {
                firstname: firstnameInput,
                lastname: lastnameInput,
                email: emailInput
            }, token);

            window.location.assign("/user/me");
            
        } catch (error) {
            console.error("Erreur de mise à jour", error);
            alert("Une erreur est survenue lors de la mise à jour de vos informations.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!currentUser) return null;

    return (
        <div className="grow flex flex-col">
            <div className="w-full bg-base-200 border-b border-base-300 py-8 px-4 sm:px-8 mb-8 shadow-sm">
                <h1 className="text-3xl font-extrabold tracking-tight text-base-content text-center uppercase">
                    Modification de votre Platypus Profil
                </h1>
            </div>

            <div className="hero">
                <div className="hero-content flex-col lg:flex-row-reverse gap-6 sm:gap-12 w-full max-w-5xl px-4 lg:py-16 py-4">

                    <div className="flex justify-center items-center">
                        <div className="avatar">
                            <div className="w-56 sm:w-72 aspect-square rounded-full shadow-lg overflow-hidden ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                                <img
                                    className="w-full h-full object-cover"
                                    alt={`Avatar de ${currentUser.firstname}`}
                                    src={getAvatarUrl()}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="w-full max-w-xl bg-base-100 border-2 border-base-300 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col">
                        <form id="user-edit-form" onSubmit={handleSubmit} className="space-y-4 gap-2 flex flex-col">
                            <div>
                                <label className="block text-lg font-bold text-secondary mb-1">Prénom</label>
                                <input
                                    type="text"
                                    required
                                    value={firstnameInput}
                                    onChange={(e) => setFirstnameInput(e.target.value)}
                                    className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                                />
                            </div>

                            <div>
                                <label className="block text-lg font-bold text-secondary mb-1">Nom</label>
                                <input
                                    type="text"
                                    required
                                    value={lastnameInput}
                                    onChange={(e) => setLastnameInput(e.target.value)}
                                    className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                                />
                            </div>

                            <div>
                                <label className="block text-lg font-bold text-secondary mb-1">Platypus email</label>
                                <input
                                    type="email"
                                    required
                                    value={emailInput}
                                    onChange={(e) => setEmailInput(e.target.value)}
                                    className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                                />
                            </div>
                        </form>
                    </div>

                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 pb-8 px-4">
                <button 
                    type="button"
                    onClick={() => window.history.back()} 
                    className="btn btn-ghost btn-lg border border-black rounded-xl sm:text-2xl px-8 order-2 sm:order-1"
                >
                    ANNULER
                </button>
                <button
                    type="submit"
                    form="user-edit-form"
                    disabled={isLoading}
                    className="btn btn-primary btn-lg font-bold border border-black rounded-xl sm:text-2xl px-8 order-1 sm:order-2 disabled:opacity-50"
                >
                    {isLoading ? "ENREGISTREMENT..." : "ENREGISTRER LES MODIFICATIONS"}
                </button>
            </div>
        </div>
    );
}