import { useState } from "react";
import type { TextFieldRiddle } from "../../types/riddle";
import PlacePhoto from "./PlacePhoto";

interface TextRiddleProps {
    riddle: TextFieldRiddle;
    onSubmit: (answer: string) => void;
    isSubmitting: boolean;
}



export default function TextFieldRiddle({
    riddle,
    onSubmit,
    isSubmitting,
}: TextRiddleProps) {
     const [answer, setAnswer] = useState("");

    function handleSubmit() {
        if (!answer.trim() || isSubmitting) {
            return;
        }


        onSubmit(answer);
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

            <div className="mb-6 rounded-xl bg-base-200 p-4">
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-base-content/60">
                    <i className="fa-solid fa-location-dot mr-2 text-primary"></i>
                    Lieu :
                </span>

                <p className="mb-3 font-bold text-base-content">
                    {riddle.address}, {riddle.city}, {riddle.postalCode}
                </p>

                <p className="text-sm leading-relaxed text-base-content/80">
                    {riddle.placeDescription}
                </p>
                <PlacePhoto photoName={riddle.placePhotoName} />
            </div>

            <div className="mb-5">
                <label
                    htmlFor="riddle-answer"
                    className="mb-2 block text-xs font-extrabold text-base-content/70"
                >
                    Réponse
                </label>

                <input
                    id="riddle-answer"
                    type="text"
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    placeholder="Votre réponse..."
                    className="input h-auto min-h-0 w-full rounded-xl border-2 bg-cream-custom 
                        px-4 py-3 text-sm text-black outline-none 
                        focus:border-orange-custom focus:outline-none focus:outline-offset-0"
                />
            </div>


            <button
                type="button"
                className="btn w-full rounded-xl border-none bg-orange-custom px-4 py-[15px] 
                    text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-45"
                disabled={!answer.trim() || isSubmitting}
                onClick={handleSubmit}
            >
                {isSubmitting ? (
                    <>
                        <span className="loading loading-spinner loading-sm" />
                        VÉRIFICATION...
                    </>
                ) : (
                    "VALIDER"
                )}
            </button>
        </div>
    )
}