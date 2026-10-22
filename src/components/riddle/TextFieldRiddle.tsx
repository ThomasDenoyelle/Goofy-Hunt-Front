import { useState } from "react";
import type { TextFieldRiddle } from "../../types/riddle";

interface TextRiddleProps {
    riddle: TextFieldRiddle;
    onSubmit: (answer: string, isCorrect: boolean) => void;
}

function normalizeAnswer(answer: string): string {
    return answer.replace(/<[^>]*>/g, "").trim().toLowerCase()
}


export default function TextFieldRiddle({
    riddle,
    onSubmit,
}: TextRiddleProps) {
     const [answer, setAnswer] = useState("");

    function handleSubmit() {
        if (!answer.trim()) {
            return;
        }

        const isCorrect = normalizeAnswer(answer) === normalizeAnswer(riddle.answer);

        onSubmit(answer, isCorrect);
    }

    return (
        <div className="w-full">

            <div className="mb-6">
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-base-content/60">
                    Question :
                </span>

                <h2 className="text-lg font-black leading-snug text-base-content">
                    {riddle.question}
                </h2>
            </div>

            <div className="mb-5">
                <label
                    htmlFor="riddle-answer"
                    className="mb-[7px] block text-[10px] font-extrabold text-[#777]"
                >
                    Réponse
                </label>

                <input
                    id="riddle-answer"
                    type="text"
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    placeholder="Votre réponse..."
                    className="
                        input 
                        h-auto 
                        min-h-0 
                        w-full 
                        rounded-xl 
                        border-2
                        bg-cream-custom 
                        px-[14px] py-[14px] 
                        text-[13px] text-black 
                        outline-none 
                        focus:border-orange-custom focus:outline-none focus:outline-offset-0
                    "
                />
            </div>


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
                    hover:bg-[var(--color-orange)] 
                    disabled:cursor-not-allowed 
                    disabled:opacity-45
                "
                disabled={!answer.trim()}
                onClick={handleSubmit}
            >
                VALIDER
            </button>
        </div>
    )
}