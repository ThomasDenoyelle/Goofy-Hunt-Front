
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
        <section className="relative mx-[14px] my-4 min-h-[calc(100%-30px)] overflow-hidden rounded-[24px] border-[3px] border-black bg-cream-custom px-4 pb-[110px] pt-5">
            <div className="mt-[15px] text-center">
                <h1 className="m-0 text-[26px] font-black">
                RÉSULTAT
                </h1>
            </div>

            {/* Temps */}
            <div className="my-[22px] grid grid-cols-2 items-center gap-2">
                <div className="flex flex-col text-center text-[13px] leading-[1.35]">
                    <span className="mb-1 font-bold">Temps écoulé</span>
                    <strong>Temps écoulé{solvingTime}</strong>
                    <p>Temps totale : {elapsedTime}</p>
                </div>

                <div className="flex flex-col text-center text-[13px] leading-[1.35]">
                    <span className="mb-1 font-bold">Statut</span>
                    <strong className="text-orange-custom text-[15px]">Réussi</strong>
                </div>
            </div>

            <div className="mt-5">
                <h2 className="mb-2 text-[19px] font-black text-orange-custom">
                    Question :
                </h2>

                <p className="m-0 text-[15px] font-extrabold leading-[1.45]">
                    {riddle.question}
                </p>
            </div>

            <div className="-mt-[15px] mr-[5px] flex justify-end">
                <img
                    src="/img/happy-platypus.png"
                    alt="Ornithorynque heureux"
                    className="w-[150px] object-contain"
                />
            </div>

            <div className="mt-5">
                <h2 className="mb-2 text-[19px] font-black text-orange-custom">
                    Votre réponse
                </h2>

                <div className="flex min-h-[42px] items-center rounded-[22px] border-2 border-black bg-cream-custom px-[15px] py-[11px] text-[13px] font-extrabold">
                    {answer}
                </div>
            </div>

            <div className="absolute bottom-[14px] left-[14px] right-[14px] grid grid-cols-2 gap-3">
                <button
                    type="button"
                    className="btn min-h-[52px] rounded-[28px] border-[3px] border-black bg-cream-custom text-sm font-black text-orange-custom active:scale-[0.96]"
                    onClick={onPause}
                >
                <i className="fa-solid fa-pause" />
                    PAUSE
                </button>

                <button
                    type="button"
                    className="btn min-h-[52px] rounded-[28px] border-[3px] border-black bg-orange-custom text-sm font-black text-cream-custom hover:bg-orange-custom active:scale-[0.96]"
                    onClick={onContinue}
                >
                CONTINUER
                <i className="fa-solid fa-arrow-right" />
                </button>
            </div>
        </section>
    );
}
