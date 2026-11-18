import {useState} from "react";
import {addTeam} from "../../services/teamService.ts";
import useAuthContext from "../../contexts/useAuthContext.ts";

export function TeamCreateModal({dialogId} : {dialogId: string}) {
    const [groupName, setGroupName] = useState("")
    const {token} = useAuthContext();

    const handleCreate = async () => {
        if (!groupName || !token) return;
        await addTeam(groupName, token);
    }

    return (
        <dialog id={dialogId} className="modal">
            <div className="modal-box">
                <h3 className="text-lg font-bold">Créez votre Team !</h3>
                <form method="dialog">
                    <input
                        type="text"
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                        placeholder="Goofy Team ..."
                    />
                    <button type="submit" onClick={handleCreate}>Confirmer</button>
                    <button className="btn">Close</button>
                </form>
            </div>
        </dialog>
    )
}