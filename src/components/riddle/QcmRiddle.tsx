import { useState } from "react";
import type { Choice, QcmRiddle } from "../../types/riddle";
import PlacePhoto from "./PlacePhoto";

interface QcmRiddleProps {
    riddle: QcmRiddle;
    onSubmit: (answer: string) => void;
    isSubmitting: boolean;
}

export default function QcmRiddle({
    riddle,
    onSubmit,
    isSubmitting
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

        onSubmit(String(choice.id));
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

            {/* Lieu */}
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
                className="btn w-full rounded-xl border-none bg-orange-custom px-4 py-3 text-sm font-black 
                    text-white hover:bg-orange-custom disabled:cursor-not-allowed disabled:opacity-45"
                disabled={selectedChoice === null || isSubmitting}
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