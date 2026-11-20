import {useState} from "react";
import {addTeam} from "../../services/teamService.ts";
import useAuthContext from "../../contexts/useAuthContext.ts";

export function TeamJoinModal({dialogId} : {dialogId: string}) {
    const [code, setCode] = useState("")
    const {token} = useAuthContext();


    return (
        <dialog id={dialogId} className="modal">
            <div className="modal-box flex flex-col gap-4 items-stretch">
                <h3 className="text-lg font-bold text-center">Créez votre Team !</h3>
                <input
                    type="text"
                    value={code}
                    className="input input-bordered flex w-full items-center gap-3 rounded-lg bg-base-200 shrink-0"
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Entrez votre code ..."
                />
                <form method="dialog" className="flex justify-center gap-4">
                    <button className="btn">Annuler</button>
                    <button type="submit" className="btn" onClick={}>Rejoindre</button>
                </form>
            </div>
        </dialog>
    )
}