import {useState} from "react";
import useAuthContext from "../../contexts/useAuthContext.ts";
import {useLocation} from "wouter";
import {joinTeam} from "../../services/teamService.ts";

export function TeamJoinModal({dialogId} : {dialogId: string}) {
    const [code, setCode] = useState("")
    const {token} = useAuthContext();
    const [, setLocation] = useLocation();

    const handleJoin = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (!code || !token) return;
        const teamData = await joinTeam(code, token);
        setLocation("/teams/" + teamData.id);
    }

    return (
        <dialog id={dialogId} className="modal">
            <div className="modal-box flex flex-col gap-4 items-stretch">
                <h3 className="text-lg font-bold text-center">Rejoindre une Team !</h3>
                <input
                    type="text"
                    value={code}
                    className="input input-bordered flex w-full items-center gap-3 rounded-lg bg-base-200 shrink-0"
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Entrez votre code ..."
                />
                <form method="dialog" className="flex justify-center gap-4">
                    <button className="btn">Annuler</button>
                    <button type="submit" className="btn" onClick={handleJoin}>Rejoindre</button>
                </form>
            </div>
        </dialog>
    )
}