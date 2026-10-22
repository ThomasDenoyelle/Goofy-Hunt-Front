import { useEffect, useId, useRef, useState } from "react";
import type { QrCodeRiddle } from "../../types/riddle";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";

interface QrCodeProps {
    riddle: QrCodeRiddle,
    onSubmit: (answer: string, isCorrect: boolean) => void;
}

export default function QrCodeRiddle({
    riddle,
    onSubmit,
}: QrCodeProps) {
    const [isScanning, setIsScanning] = useState(false);
    const readerId = `qr-reader-${useId().replace(/:/g, "")}`;
    const [error, setError] = useState<string | null>(null);
    const scannerRef = useRef<Html5Qrcode | null>(null);
    const onSubmitRef = useRef(onSubmit);

     useEffect(() => {
        onSubmitRef.current = onSubmit;
    }, [onSubmit]);

    useEffect(() => {
        if (!isScanning) {
            return;
        }

        let active = true;
        let started = false;

        const scanner = new Html5Qrcode(readerId, {
            formatsToSupport: [
                Html5QrcodeSupportedFormats.QR_CODE,
            ],
            verbose: false
        });

        scannerRef.current = scanner;

        async function startScanner() {
            try {
                await scanner.start(
                    { facingMode: "environment" },
                    {
                        fps: 10,
                        qrbox: {
                            width: 250,
                            height: 250,
                        },
                    },
                    async (scannedValue) => {
                        if (!active) {
                            return;
                        }

                        active = false;

                        try {
                            await scanner.stop();
                        } catch {
                            // Le scanner peut déjà être arrêté.
                        }

                        scanner.clear();
                        scannerRef.current = null;

                        setIsScanning(false);
                        setError(null);

                        const isCorrect =
                            scannedValue.trim() ===
                            riddle.qrCodeValue.trim();

                        onSubmitRef.current(
                            scannedValue,
                            isCorrect
                        );
                    },
                    () => {
                        // Les erreurs de lecture sont normales
                        // tant qu'aucun QR code n'est détecté.
                    }
                );

                started = true;

                if (!active) {
                    await scanner.stop();
                    scanner.clear();
                }

            } catch {
                if (active) {
                    active = false;
                    setIsScanning(false);
                    setError(
                        "Impossible d'accéder à la caméra. Vérifiez les autorisations de votre navigateur."
                    );
                }
            }
        }

        void startScanner();

        return () => {
            active = false;

            if (started) {
                void scanner.stop()
                    .then(() => scanner.clear())
                    .catch(() => {});
            }

            if (scannerRef.current === scanner) {
                scannerRef.current = null;
            }
        };
    }, [isScanning, readerId, riddle.qrCodeValue]);

    function handleScan() {
        setError(null);
        setIsScanning(true);
    }

    function handleCancel() {
        setIsScanning(false);
        setError(null);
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

            {/* Zone du scanner */}
            <div className="mb-5 overflow-hidden rounded-xl border-2 border-base-300 bg-base-200 p-3">
                {isScanning ? (
                    <>
                        <div
                            id={readerId}
                            className="w-full overflow-hidden rounded-lg"
                        />

                        <p className="mt-3 text-center text-sm text-base-content/70">
                            Pointez votre caméra vers le QR code.
                        </p>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center gap-3 py-8">
                        <i className="fa-solid fa-qrcode text-5xl text-base-content/60" />

                        <p className="text-center text-sm font-semibold text-base-content/70">
                            Scanner votre QR code
                        </p>
                    </div>
                )}
            </div>

            {error && (
                <p
                    role="alert"
                    className="mb-4 text-sm font-semibold text-error"
                >
                    {error}
                </p>
            )}

            {isScanning ? (
                <button
                    type="button"
                    className="btn w-full rounded-[13px] border-none bg-base-300 font-extrabold text-base-content shadow-none hover:bg-base-300"
                    onClick={handleCancel}
                >
                    ANNULER
                </button>
            ) : (
                <button
                    type="button"
                    className="btn w-full rounded-[13px] border-none bg-[var(--color-orange)] px-4 py-[15px] text-[13px] font-black text-white shadow-none hover:bg-[var(--color-orange)]"
                    onClick={handleScan}
                >
                    <i className="fa-solid fa-camera mr-2" />
                    SCANNER LE QR CODE
                </button>
            )}
        </div>
    )
}