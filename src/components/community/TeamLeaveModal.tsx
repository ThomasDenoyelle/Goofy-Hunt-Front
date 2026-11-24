import {leaveTeam} from "../../services/teamService.ts";
import useAuthContext from "../../contexts/useAuthContext.ts";
import {useLocation} from "wouter";

export function TeamLeaveModal({groupId, dialogId} : {groupId: string,dialogId: string}) {
    const [, setLocation] = useLocation();
    const {token} = useAuthContext();

    const handleDelete = async (e : Event) => {
        e.preventDefault();
        if (!token) return;
        await leaveTeam(groupId, token);
        console.log(`${groupId} deleted successfully.`);
        setLocation("/");}

    return (
        <dialog id={dialogId} className="modal">
            <div className="modal-box flex flex-col gap-4 items-stretch">
                <h3 className="text-lg font-bold text-center">Voulez vous vraiment quitter cette Team ?</h3>
                <form method="dialog" className="flex justify-center gap-4">
                    <button className="btn">Annuler</button>
                    <button type="submit" className="btn" onClick={handleDelete}>Confirmer</button>
                </form>
            </div>
        </dialog>
    )
}