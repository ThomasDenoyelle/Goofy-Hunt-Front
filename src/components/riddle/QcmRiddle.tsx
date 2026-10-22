import { useState } from "react";
import type { Choice, MultipleChoicesRiddle } from "../../types/riddle";

interface QcmRiddleProps {
    riddle: MultipleChoicesRiddle;
    onSubmit: (answer: string, isCorrect: boolean) => void;
}

export default function QcmRiddle({
    riddle,
    onSubmit,
}: QcmRiddleProps) {
    const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

    function handleSubmit() {
        if (selectedChoice === null) {
            return;
        }

        const choice = riddle.choices.find(
            (choice: Choice) => choice.id === selectedChoice
        );

        if (!choice) {
            return;
        }

        onSubmit(
            choice.label,
            choice.isTrue
        );
    }

    return (
        <div className="w-full">
            {/* Question */}
            <div className="mb-6">
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-base-content/60">
                    Question :
                </span>

                <h2 className="text-lg font-black leading-snug text-base-content">
                    {riddle.question}
                </h2>
            </div>

            {/* Réponses */}
            <div className="mb-6 flex flex-col gap-3">
                {riddle.choices.map((choice) => {
                    const isSelected = selectedChoice === choice.id;

                    return (
                        <button
                            key={choice.id}
                            type="button"
                            aria-pressed={isSelected}
                            className={`btn h-auto min-h-14 w-full justify-start whitespace-normal rounded-xl border-2 px-4 py-3 text-left text-sm font-bold normal-case shadow-none transition-colors ${
                                isSelected
                                    ? "border-orange-500 bg-orange-100 text-orange-700 hover:border-orange-600 hover:bg-orange-100"
                                    : "border-base-300 bg-base-100 text-base-content hover:border-orange-400 hover:bg-base-200"
                            }`}
                            onClick={() => setSelectedChoice(choice.id)}
                        >
                            {choice.label}
                        </button>
                    );
                })}
            </div>

            {/* Validation */}
            <button
                type="button"
                className="
                    btn 
                    w-full 
                    rounded-[13px] 
                    border-none 
                    bg-[var(--color-orange)] 
                    px-4 py-[15px] 
                    text-[13px] 
                    font-black 
                    text-white 
                    shadow-none 
                    hover:bg-[var(--color-orange)] 
                    disabled:cursor-not-allowed 
                    disabled:opacity-45
                "
                disabled={selectedChoice === null}
                onClick={handleSubmit}
            >
                VALIDER
            </button>
        </div>
    )
}