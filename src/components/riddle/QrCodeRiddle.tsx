import { useEffect, useId, useRef, useState } from "react";
import type { QrCodeRiddle } from "../../types/riddle";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
import PlacePhoto from "./PlacePhoto";

interface QrCodeProps {
    riddle: QrCodeRiddle,
    onSubmit: (answer: string) => void;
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

        const stopAndClearScanner = async () => {
            if (!started) {
                return;
            }
            started = false;

            try {
                if (scanner.isScanning) {
                    await scanner.stop();
                }
                scanner.clear();
            } catch {
                // Ignore les erreurs si le DOM est déjà démonté ou le scanner arrêté
            }
        }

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
                        await stopAndClearScanner();

                        scannerRef.current = null;

                        setIsScanning(false);
                        setError(null);


                        onSubmitRef.current(
                            scannedValue,
                        );
                    },
                    () => {
                        // Les erreurs de lecture sont normales
                        // tant qu'aucun QR code n'est détecté.
                    }
                );

                started = true;

                if (!active) {
                    await stopAndClearScanner();
                }

            } catch {
                if (active) {
                    active = false;
                    started = false;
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
            void stopAndClearScanner();

            if (scannerRef.current === scanner) {
                scannerRef.current = null;
            }
        };
    }, [isScanning, readerId]);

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
                    className="btn w-full rounded-xl border-none bg-base-300 font-extrabold text-base-content shadow-none hover:bg-base-300"
                    onClick={handleCancel}
                >
                    ANNULER
                </button>
            ) : (
                <button
                    type="button"
                    className="btn w-full rounded-xl border-none bg-orange-custom px-4 py-3 text-sm font-black text-white shadow-none hover:bg-orange-custom"
                    onClick={handleScan}
                >
                    <i className="fa-solid fa-camera mr-2" />
                    SCANNER LE QR CODE
                </button>
            )}
        </div>
    )
}