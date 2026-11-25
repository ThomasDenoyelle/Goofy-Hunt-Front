import {useState} from "react";
import {addTeam} from "../../services/teamService.ts";
import useAuthContext from "../../contexts/useAuthContext.ts";
import {useLocation} from "wouter";

export function TeamCreateModal({dialogId} : {dialogId: string}) {
    const [groupName, setGroupName] = useState("")
    const [, setLocation] = useLocation();
    const {token} = useAuthContext();

    const handleCreate = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (!groupName || !token) return;
        const teamData = await addTeam(groupName, token);
        setLocation("/teams/" + teamData.id);
    }

    return (
        <dialog id={dialogId} className="modal">
            <div className="modal-box flex flex-col gap-4 items-stretch">
                <h3 className="text-lg font-bold text-center">Créez votre Team !</h3>
                <input
                    type="text"
                    value={groupName}
                    className="input input-bordered flex w-full items-center gap-3 rounded-lg bg-base-200 shrink-0"
                    onChange={(e) => setGroupName(e.target.value)}
                    placeholder="Goofy Team ..."
                />
                <form method="dialog" className="flex justify-center gap-4">
                    <button className="btn">Annuler</button>
                    <button type="submit" className="btn" onClick={handleCreate}>Confirmer</button>
                </form>
            </div>
        </dialog>
    )
}