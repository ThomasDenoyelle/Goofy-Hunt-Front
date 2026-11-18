
import type { AnyRiddle } from "../../../types/riddle";

interface SuccessResultProps {
    riddle: AnyRiddle;
    answer: string | null;
    elapsedTime: string;
    solvingTime: string;
    onPause: () => void;
    onContinue: () => void;
}

export default function SuccessResult({
    riddle,
    answer,
    elapsedTime,
    solvingTime,
    onPause,
    onContinue,
}: SuccessResultProps) {

    return (
        <section className="relative mx-3 my-4 overflow-hidden rounded-3xl border-2 border-black bg-cream-custom px-4 pb-24 pt-5">
            <div className="mt-2 text-center">
                <h1 className="m-0 text-2xl font-black">
                RÉSULTAT
                </h1>
            </div>

            {/* Temps */}
            <div className="my-5 grid grid-cols-2 items-center gap-2">
                <div className="flex flex-col text-center text-sm">
                    <span className="mb-1 font-bold">Temps écoulé</span>
                    <strong>{solvingTime}</strong>
                    <p>Temps totale : {elapsedTime}</p>
                </div>

                <div className="flex flex-col text-center text-sm">
                    <span className="mb-1 font-bold">Statut</span>
                    <strong className="text-orange-custom text-base">Réussi</strong>
                </div>
            </div>

            <div className="mt-5">
                <h2 className="mb-2 text-lg font-black text-orange-custom">
                    Question :
                </h2>

                <p className="m-0 text-sm font-extrabold leading-relaxed">
                    {riddle.question}
                </p>
            </div>

            <div className="flex justify-end">
                <img
                    src="/img/happy-platypus.png"
                    alt="Ornithorynque heureux"
                    className="size-35 object-contain"
                />
            </div>

            <div className="mt-5">
                <h2 className="mb-2 text-lg font-black text-orange-custom">
                    Votre réponse
                </h2>

                <div className="flex min-h-12 items-center rounded-2xl border-2 border-black bg-cream-custom px-4 py-3 text-sm font-extrabold">
                    {answer}
                </div>
            </div>

            <div className="absolute bottom-3 left-3 right-3 grid grid-cols-2 gap-3">
                <button
                    type="button"
                    className="btn min-h-12 rounded-full border-2 border-black bg-cream-custom text-sm font-black text-orange-custom active:scale-95"
                    onClick={onPause}
                >
                <i className="fa-solid fa-pause" />
                    PAUSE
                </button>

                <button
                    type="button"
                    className="btn min-h-12 rounded-full border-2 border-black bg-orange-custom text-sm font-black text-cream-custom hover:bg-orange-custom active:scale-95"
                    onClick={onContinue}
                >
                CONTINUER
                <i className="fa-solid fa-arrow-right" />
                </button>
            </div>
        </section>
    );
}
