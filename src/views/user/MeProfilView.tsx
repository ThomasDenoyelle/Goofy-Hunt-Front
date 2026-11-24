import { useRef, useState } from "react";
import useAuthContext from "../../contexts/useAuthContext";
import { deleteUser, deleteUserAvatar, setUserAvatar } from "../../services/userService";
import { Link } from "wouter";
import ProfileHero from "../../components/user/ProfileHero";
import ProfileInfoCard from "../../components/user/ProfileInfoCard";
import { DANGER_BUTTON, NEUTRAL_BUTTON, PRIMARY_BUTTON } from "../../components/common/buttonStyles";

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
        <main className="min-h-0 w-full flex-1 overflow-y-auto px-[18px] py-[18px] text-black">
            <div className="mx-auto flex w-full max-w-md flex-col gap-5">
                <h1 className="text-5xl">Mon profil</h1>

                <ProfileHero
                    avatarUrl={avatarUrl}
                    firstname={currentUser.firstname}
                    lastname={currentUser.lastname}
                    onEditAvatar={() => modalRef.current?.showModal()}
                />

                <ProfileInfoCard
                    items={[
                        { icon: "fa-user", label: "Prénom", value: currentUser.firstname },
                        { icon: "fa-id-card", label: "Nom", value: currentUser.lastname },
                        { icon: "fa-envelope", label: "Email", value: currentUser.email },
                    ]}
                />

                <div className="flex flex-col gap-3 pb-4">
                    <Link href="/users/me/edit" className={PRIMARY_BUTTON}>
                        <i className="fa-solid fa-pen"></i>
                        Modifier mon profil
                    </Link>

                    <form onSubmit={handleDeleteAccount}>
                        <button
                            type="submit"
                            className={DANGER_BUTTON}
                            onClick={(e) => {
                                if (!window.confirm(`Voulez-vous vraiment supprimer votre compte ${currentUser.firstname} ${currentUser.lastname} ?`)) {
                                    e.preventDefault();
                                }
                            }}
                        >
                            <i className="fa-solid fa-trash-can"></i>
                            Supprimer mon compte
                        </button>
                    </form>
                </div>
            </div>

            <dialog ref={modalRef} id="avatar_modal" className="modal modal-bottom sm:modal-middle">
                <div className="modal-box max-w-md rounded-3xl border-[3px] border-black bg-cream-custom p-5 text-black">
                    <div className="flex items-center justify-between">
                        <h3 className="text-2xl">Photo de profil</h3>
                        <button
                            type="button"
                            className="btn btn-circle btn-sm border-2 border-black bg-base-100"
                            onClick={() => modalRef.current?.close()}
                            aria-label="Fermer"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onSubmit={handleAvatarSubmit} className="mt-5 flex flex-col gap-5">
                        <div className="flex justify-center">
                            <div className="h-28 w-28 overflow-hidden rounded-full border-[3px] border-black">
                                <img src={avatarUrl} alt="Avatar actuel" className="h-full w-full object-cover" />
                            </div>
                        </div>

                        {currentUser.avatarName && (
                            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 border-black bg-base-100 px-4 py-3">
                                <span className="flex items-center gap-2 font-sans font-semibold text-red-700">
                                    <i className="fa-solid fa-trash-can"></i>
                                    Supprimer l'avatar actuel
                                </span>
                                <input
                                    type="checkbox"
                                    className="checkbox checkbox-error border-2 border-black"
                                    checked={deleteAvatar}
                                    onChange={(e) => setDeleteAvatar(e.target.checked)}
                                />
                            </label>
                        )}

                        <div className="flex flex-col gap-2">
                            <label htmlFor="avatar_file" className="text-sm font-bold">
                                {currentUser.avatarName ? "Remplacer par une nouvelle image" : "Choisir une image"}
                            </label>
                            <input
                                id="avatar_file"
                                type="file"
                                accept="image/png, image/jpeg, image/webp"
                                className="file-input w-full rounded-2xl border-2 border-black bg-base-100 font-sans file:border-0 file:bg-secondary file:font-bold file:text-white"
                                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                            />
                            <span className="font-sans text-xs text-black/60">Formats acceptés : PNG, JPG, WEBP (max 2 Mo)</span>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row-reverse">
                            <button type="submit" className={PRIMARY_BUTTON}>
                                Enregistrer
                            </button>
                            <button type="button" className={NEUTRAL_BUTTON} onClick={() => modalRef.current?.close()}>
                                Annuler
                            </button>
                        </div>
                    </form>
                </div>

                <form method="dialog" className="modal-backdrop">
                    <button>fermer</button>
                </form>
            </dialog>
        </main>
    )
}
