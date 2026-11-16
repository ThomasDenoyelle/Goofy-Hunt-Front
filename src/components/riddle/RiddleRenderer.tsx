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

        case "multipleChoice":
            return (
                <QcmRiddle
                    riddle={riddle}
                    onSubmit={onSubmit}
                />
            );

        case "textField":
            return (
                <TextFieldRiddle
                    riddle={riddle}
                    onSubmit={onSubmit}
                />
            );

        case "qrCode":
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