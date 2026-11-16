interface FailureResultProps {
    penalityValue: number;
    elapsedTime: string;
    onRetry: () => void;
}

export default function FailureResult({
    penalityValue,
    elapsedTime,
    onRetry,
}: FailureResultProps) {
    return (
        <section className="mx-[14px] my-[25px] flex flex-col items-center rounded-[25px] border-[3px] border-black bg-cream-custom px-5 py-[30px] text-center">
            <i className="fa-solid fa-circle-xmark text-[40px] text-orange-custom" />

            <h2 className="mb-2 mt-[15px] text-xl font-black">
                Réponse fausse
            </h2>

            <img
                src="/img/angry-platypus.png"
                alt="Ornithorynque en colère"
                className="my-[10px] size-[140px] object-contain"
            />

            <span className="rounded-[20px] bg-orange-custom px-[15px] py-[7px] font-black text-cream-custom">
                +{penalityValue} secondes
            </span>

            <p className="m-0">
                Cette pénalité a été ajoutée à votre temps.
            </p>

            <strong className="mt-[15px]">
                Temps actuel : {elapsedTime}
            </strong>

            <button
                type="button"
                onClick={onRetry}
                className="btn mt-5 min-h-[48px] rounded-[25px] border-[3px] border-black bg-cream-custom px-[25px] font-black text-orange-custom"
            >
                RÉESSAYER
            </button>
        </section>
    );
}
