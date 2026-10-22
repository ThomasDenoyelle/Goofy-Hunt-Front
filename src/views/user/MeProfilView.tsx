import { useRef, useState } from "react";
import useAuthContext from "../../contexts/useAuthContext";

export default function MeProfilView() {
    const { currentUser, getAvatarUrl } = useAuthContext();

    const modalRef = useRef<HTMLDialogElement>(null);
    const [deleteAvatar, setDeleteAvatar] = useState(false);

    const avatarUrl = getAvatarUrl();



    if (!currentUser) return null;

    return (
        <div className="grow flex flex-col">
            <div className="w-full bg-base-200 border-b border-base-300 py-8 px-4 sm:px-8 mb-8 shadow-sm">
                <h1 className="text-3xl font-extrabold tracking-tight text-base-content text-center uppercase">
                    Votre Platypus Profil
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
                                        alt={`Avatar de ${currentUser.firstname}`}
                                        src={avatarUrl}
                                    />
                                </div>
                            </div>

                            <button
                                type="button"
                                className="btn btn-circle btn-primary absolute bottom-2 right-2 shadow-md hover:scale-110 transition-transform"
                                onClick={() => modalRef.current?.showModal()}
                                title="Modifier l'avatar"
                            >
                                <i className="fa-solid fa-camera text-base"></i>
                            </button>
                        </div>
                    </div>

                    <div className="w-full max-w-xl bg-base-100 border-2 border-base-300 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4 gap-2 flex flex-col">
                        <div>
                            <label className="block text-lg font-bold text-secondary mb-1">Prénom</label>
                            <input
                                type="text"
                                value={currentUser.firstname}
                                disabled
                                className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                            />
                        </div>

                        <div>
                            <label className="block text-lg font-bold text-secondary mb-1">Nom</label>
                            <input
                                type="text"
                                value={currentUser.lastname}
                                disabled
                                className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                            />
                        </div>

                        <div>
                            <label className="block text-lg font-bold text-secondary mb-1">Platypus email</label>
                            <input
                                type="email"
                                value={currentUser.email}
                                disabled
                                className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-center items-center pt-4 pb-8 gap-4 flex-wrap">

            </div>

            
        </div>
    )
}