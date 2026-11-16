interface JoinHuntModalProps {
    huntId: number;
    onClose: () => void;
    onPlaySolo: () => void;
    isLoading: boolean;
}

export default function JoinHuntModal({
    huntId,
    onClose,
    onPlaySolo,
    isLoading
}: JoinHuntModalProps) {
    return (

        <div className="modal modal-open" role="dialog" aria-modal="true" aria-labelledby="join-hunt-title">

            <div className="modal-box relative w-full max-h-[70vh] overflow-y-auto p-8
                        rounded-3xl border-[3px] border-black bg-white text-neutral-900
                        shadow-[8px_8px_0_#000]">

                <button
                    type="button"
                    className="btn btn-circle btn-sm absolute right-3 top-3
                        border-2 border-black bg-white text-black
                        hover:bg-neutral-100 hover:rotate-90"
                    onClick={onClose}
                    aria-label="Fermer"
                >
                    ×
                </button>

                <h2
                    id="join-hunt-title"
                    className="mb-2 flex items-center gap-3 text-3xl font-black tracking-tight"
                >
                    PARTICIPER
                    <i className="fas fa-users"></i>
                </h2>

                <p className="mb-7 text-sm text-neutral-500">
                    Chasse n° {huntId}
                </p>

                <div className="flex flex-col gap-4">

                    <button
                        type="button"
                        className="btn btn-lg w-full rounded-full border-2 border-black
                            bg-orange-custom text-black font-black
                            shadow-[0_4px_0_#000]
                            hover:bg-orange-custom
                            hover:shadow-[0_4px_0_#000]
                            active:translate-y-[3px]
                            active:shadow-[0_1px_0_#000]"
                        onClick={onPlaySolo}
                    >
                        {isLoading ? (
                            <>
                                <span className="loading loading-spinner loading-sm"></span>
                                CRÉATION DE LA PARTIE...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-user" aria-hidden="true"></i>
                                JOUER EN SOLO
                            </>
                        )}
                    </button>

                    <div className="flex items-center gap-4 text-xs font-extrabold text-neutral-400">
                        <span className="h-px flex-1 bg-neutral-300"></span>
                        OU
                        <span className="h-px flex-1 bg-neutral-300"></span>
                    </div>

                    <button
                        type="button"
                        className="btn btn-lg w-full rounded-full border-2 border-black
                            bg-cream-custom text-black font-black
                            shadow-[0_4px_0_#000]
                            hover:bg-cream-custom
                            hover:shadow-[0_4px_0_#000]
                            active:translate-y-[3px]
                            active:shadow-[0_1px_0_#000]"
                        onClick={onClose}
                    >
                        <i className="fas fa-users" aria-hidden="true"></i>
                        JOUER EN EQUIPE
                    </button>

                </div>
            </div>

            <button
                type="button"
                className="modal-backdrop"
                onClick={onClose}
                aria-label="Fermer la modale"
            ></button>

        </div>

    )
}