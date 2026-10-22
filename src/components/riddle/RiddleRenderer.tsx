import type { AnyRiddle } from "../../types/riddle";
import QcmRiddle from "./QcmRiddle";
import QrCodeRiddle from "./QrCodeRiddle";
import TextFieldRiddle from "./TextFieldRiddle";

interface RiddleRendererProps {
    riddle: AnyRiddle;
    onSubmit: (answer: string) => void;
}

export default function RiddleRenderer({
    riddle,
    onSubmit
}: RiddleRendererProps) {
    switch (riddle.type) {

        case "QCM":
            return (
                <QcmRiddle
                    riddle={riddle}
                    onSubmit={onSubmit}
                />
            );

        case "TEXT_FIELD":
            return (
                <TextFieldRiddle
                    riddle={riddle}
                    onSubmit={onSubmit}
                />
            );

        case "QR_CODE":
            return (
                <QrCodeRiddle
                    riddle={riddle}
                    onSubmit={onSubmit}
                 />
            )

        default:
            return (
                <p>
                    Type d'énigme non supporté.
                </p>
            );
    }

}