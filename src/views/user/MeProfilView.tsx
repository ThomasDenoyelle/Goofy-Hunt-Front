import { useRef, useState } from "react";
import useAuthContext from "../../contexts/useAuthContext";
import { deleteUser, deleteUserAvatar, setUserAvatar } from "../../services/userService";
import { Link } from "wouter";

export default function MeProfilView() {
    const { currentUser, getAvatarUrl, token, logout } = useAuthContext();

    const modalRef = useRef<HTMLDialogElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [deleteAvatar, setDeleteAvatar] = useState(false);

    const avatarUrl = getAvatarUrl();


    const handleAvatarSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!token) return;

        try {
            if (deleteAvatar) {
                await deleteUserAvatar(token);
            } 
            else if (selectedFile) {
                await setUserAvatar(selectedFile, token);
            } 
            else {
                alert("Veuillez sélectionner une image ou cocher la suppression.");
                return;
            }
            
            modalRef.current?.close();
            window.location.reload();            
        } catch (error) {
            console.error("Erreur d'upload", error);
            alert("Erreur lors du traitement de l'image.");
        }
    };

    const handleDeleteAccount = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!currentUser || !token) return;
        
        try {
            await deleteUser(currentUser.id, token);
            await logout();
            window.location.assign("/")
        } catch (error) {
            console.error("Erreur lors de la suppression", error);
            alert("Une erreur est survenue lors de la suppression du compte.");
        }
    };

    if (!currentUser) return null;

    return (
        <div className="grow flex flex-col">
            <div className="w-full bg-base-200 border-b border-base-300 py-4 px-4 sm:px-8 shadow-sm">
                <h1 className="text-2xl font-extrabold tracking-tight text-base-content text-center uppercase">
                    Votre Platypus Profil
                </h1>
            </div>

            <div className="overflow-y-auto">
                <div className="hero mt-3.5">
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
                                <label className="block text-lg font-bold text-secondary mb-1">Email</label>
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
                    <Link 
                        href="/users/me/edit" 
                        className="btn btn-primary btn-lg font-bold border border-black rounded-xl sm:text-2xl px-8"
                    >
                        MODIFIER
                    </Link>
                    
                    <form onSubmit={handleDeleteAccount} className="inline-block">
                        <button 
                            type="submit" 
                            className="btn btn-error btn-lg font-bold border border-black rounded-xl sm:text-2xl px-8 text-base-100"
                            onClick={(e) => {
                                if (!window.confirm(`Voulez-vous vraiment supprimer votre compte ${currentUser.firstname} ${currentUser.lastname} ?`)) {
                                    e.preventDefault();
                                }
                            }}
                            >
                            SUPPRIMER
                        </button>
                    </form>
                </div>
            </div>

            <dialog ref={modalRef} id="avatar_modal" className="modal modal-bottom sm:modal-middle">
                <div className="modal-box bg-base-100 border-2 border-base-300 rounded-3xl p-6 max-w-md shadow-2xl">
                    <div className="flex items-center justify-between pb-4 border-b border-base-200">
                        <h3 className="font-extrabold text-2xl uppercase tracking-wide text-base-content">
                            Photo de profil
                        </h3>
                        <button type="button" className="btn btn-sm btn-circle btn-ghost" onClick={() => modalRef.current?.close()}>✕</button>
                    </div>

                    <form onSubmit={handleAvatarSubmit} className="mt-6 space-y-6">
                        <div className="flex flex-col items-center">
                            <div className="avatar">
                                <div className="w-32 aspect-square rounded-full ring-4 ring-primary ring-offset-4 ring-offset-base-100 shadow-md overflow-hidden">
                                    <img src={avatarUrl} alt="Avatar actuel" className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>

                        {currentUser.avatarName && (
                            <div className="form-control bg-base-200/60 border border-base-300 rounded-2xl p-3.5">
                                <label className="label cursor-pointer p-0 flex items-center justify-between gap-4">
                                    <span className="label-text font-bold text-error flex items-center gap-2">
                                        <i className="fa-solid fa-trash-can"></i> Supprimer l'avatar actuel
                                    </span>
                                    <input 
                                        type="checkbox" 
                                        className="checkbox checkbox-error bg-base-300 border-primary border checkbox-md rounded-lg"
                                        checked={deleteAvatar}
                                        onChange={(e) => setDeleteAvatar(e.target.checked)}
                                    />
                                </label>
                            </div>
                        )}

                        <div className="form-control w-full space-y-2">
                            <label className="label p-0">
                                <span className="label-text font-bold text-secondary text-base">
                                    {currentUser.avatarName ? 'Remplacer par une nouvelle image' : 'Choisir une image'}
                                </span>
                            </label>
                            <input 
                                type="file" 
                                accept="image/png, image/jpeg, image/webp"
                                className="file-input file-input-bordered file-input-secondary bg-base-200 w-full rounded-xl transition flex items-center file:h-full file:flex file:items-center file:rounded-xl file:border-none file:px-4 file:font-bold file:mr-4 file:cursor-pointer"
                                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                            />
                            <span className="label-text-alt text-base-content/60 text-xs">Formats acceptés : PNG, JPG, WEBP (max 2 Mo)</span>
                        </div>

                        <div className="modal-action pt-4 border-t border-base-200 flex justify-end gap-3">
                            <button type="button" className="btn btn-ghost rounded-xl" onClick={() => modalRef.current?.close()}>
                                Annuler
                            </button>
                            <button type="submit" className="btn btn-secondary text-white font-bold px-8 rounded-xl shadow-md hover:scale-105 transition-transform normal-case">
                                Enregistrer
                            </button>
                        </div>
                    </form>
                </div>
                
                <form method="dialog" className="modal-backdrop">
                    <button>fermer</button>
                </form>
            </dialog>
        </div>
    )
}