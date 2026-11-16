
import { useRoute } from "wouter";
import useAuthContext from "../../contexts/useAuthContext";

export default function GameplayView() {
    const [, params] = useRoute("/hunts/:id/gameplay/:attemptId");
    const { token } = useAuthContext();

    const huntId = Number(params?.id);

    if (!huntId || Number.isNaN(huntId)) {
        return <p>Identifiant de chasse invalide.</p>;
    }

    if (!token) {
        return <p>Authentification en cours...</p>;
    }

    return (
        <div className="flex h-full w-full flex-col">
            <h1 className="text-2xl font-black">
                Gameplay
            </h1>

            <p>Chasse numéro : {huntId}</p>
        </div>
    );
}
