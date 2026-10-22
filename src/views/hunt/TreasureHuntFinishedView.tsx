import { Link, useRoute } from "wouter";

export default function TreasureHuntFinishedView()
{
    const [, params] =
        useRoute("/hunts/:id/finished");

    const huntId = Number(params?.id);


    return (
        <main className="flex min-h-full items-center justify-center bg-cream-custom px-[15px] py-5">

            <section className="relative box-border w-full rounded-[28px] border-[3px] border-black bg-cream-custom px-5 py-[25px] text-center">

                <div className="-mt-[55px] mx-auto mb-3 flex size-[65px] items-center justify-center rounded-full border-[3px] border-black bg-orange-custom text-[27px] text-cream-custom">
                    <i className="fa-solid fa-trophy" />
                </div>

                <h1 className="mb-2 mt-[22px] text-[25px] font-black">
                    FIN DE LA HUNT
                </h1>

                <p className="m-0 text-sm font-black text-orange-custom">
                    RÉSULTAT TOTAL
                </p>

                <div className="mx-auto my-3 w-fit rounded-2xl bg-orange-custom px-[30px] py-[10px] text-[25px] font-black text-cream-custom">
                    15:35 {/* Mettre le vrai temps plus tard */}
                </div>

                <img
                    src="/img/very-happy-platypus.png"
                    alt="Platypus heureux"
                    className="mx-auto my-[5px] size-[230px] object-contain"
                />

                <h2 className="my-[5px] text-[25px] font-black text-orange-custom">
                    BRAVO !
                </h2>

                <p className="mb-5 text-sm font-bold">
                    Vous avez réussi
                    la hunt !
                </p>

                <div className="flex flex-col gap-[10px]">

                    <Link
                        href={`/hunts/${huntId}/reviews`}
                        className="btn min-h-[52px] rounded-[28px] border-[3px] border-black bg-orange-custom text-[13px] font-black text-cream-custom no-underline hover:bg-orange-custom"
                    >
                        DONNER MON AVIS
                    </Link>

                    <Link
                        href={`/hunts/${huntId}`}
                        className="btn min-h-[52px] rounded-[28px] border-[3px] border-black bg-cream-custom text-[13px] font-black text-orange-custom no-underline hover:bg-cream-custom"
                    >
                        RETOUR À LA HUNT
                    </Link>

                </div>
            </section>
        </main>
    )
}