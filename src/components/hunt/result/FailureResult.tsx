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
        <section className="mx-3 mt-5 flex flex-col maw-w-md items-center rounded-3xl border-2 border-black bg-cream-custom px-5 py-6 text-center">
            <i className="fa-solid fa-circle-xmark text-4xl text-orange-custom" />

            <h2 className="mb-2 mt-3 text-xl font-black">
                Réponse fausse
            </h2>

            <img
                src="/img/angry-platypus.png"
                alt="Ornithorynque en colère"
                className="my-3 size-35 object-contain"
            />

            <span className="rounded-full bg-orange-custom px-4 py-2 font-black text-cream-custom">
                +{penalityValue} secondes
            </span>

            <p className="mt-3 text-sm">
                Cette pénalité a été ajoutée à votre temps.
            </p>

            <strong className="mt-3">
                Temps actuel : {elapsedTime}
            </strong>

            <button
                type="button"
                onClick={onRetry}
                className="btn mt-5 min-h-12 rounded-full border-2 border-black bg-cream-custom px-5 font-black text-orange-custom"
            >
                RÉESSAYER
            </button>
        </section>
    );
}
