import { useState } from "react";
import useAuthContext from "../../contexts/useAuthContext";
import { updateUserProfile } from "../../services/userService";
import ProfileHero from "../../components/user/ProfileHero";
import { NEUTRAL_BUTTON, PRIMARY_BUTTON } from "../../components/common/buttonStyles";

const INPUT_CLASS =
    "input h-12 w-full rounded-2xl border-2 border-black bg-cream-custom font-sans text-base font-medium text-black focus:border-secondary focus:outline-none";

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

            window.location.assign("/users/me");
            
        } catch (error) {
            console.error("Erreur de mise à jour", error);
            alert("Une erreur est survenue lors de la mise à jour de vos informations.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!currentUser) return null;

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

                <h1 className="-mt-2 text-5xl">Modifier mon profil</h1>

                <ProfileHero
                    avatarUrl={getAvatarUrl()}
                    firstname={firstnameInput || currentUser.firstname}
                    lastname={lastnameInput || currentUser.lastname}
                />

                <section className="card rounded-[18px] border-[3px] border-black bg-base-100">
                    <form id="user-edit-form" onSubmit={handleSubmit} className="card-body gap-4 p-4">
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="edit_firstname" className="text-sm font-bold">Prénom</label>
                            <input
                                id="edit_firstname"
                                type="text"
                                required
                                value={firstnameInput}
                                onChange={(e) => setFirstnameInput(e.target.value)}
                                className={INPUT_CLASS}
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="edit_lastname" className="text-sm font-bold">Nom</label>
                            <input
                                id="edit_lastname"
                                type="text"
                                required
                                value={lastnameInput}
                                onChange={(e) => setLastnameInput(e.target.value)}
                                className={INPUT_CLASS}
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="edit_email" className="text-sm font-bold">Email</label>
                            <input
                                id="edit_email"
                                type="email"
                                required
                                value={emailInput}
                                onChange={(e) => setEmailInput(e.target.value)}
                                className={INPUT_CLASS}
                            />
                        </div>
                    </form>
                </section>

                <div className="flex flex-col gap-3 pb-4">
                    <button
                        type="submit"
                        form="user-edit-form"
                        disabled={isLoading}
                        className={PRIMARY_BUTTON}
                    >
                        {isLoading ? (
                            <>
                                <span className="loading loading-spinner loading-sm"></span>
                                Enregistrement...
                            </>
                        ) : (
                            <>
                                <i className="fa-solid fa-check"></i>
                                Enregistrer
                            </>
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className={NEUTRAL_BUTTON}
                    >
                        Annuler
                    </button>
                </div>
            </div>
        </main>
    );
}
