import type { QrCodeRiddle } from "../../types/riddle";

interface QrCodeProps {
    riddle: QrCodeRiddle,
}

export default function QrCodeRiddle({
    riddle,
}: QrCodeProps) {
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



            <button type="button">
                SCANNER LE QR CODE
            </button>
        </div>
    )
}