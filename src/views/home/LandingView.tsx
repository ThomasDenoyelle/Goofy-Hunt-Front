import { Link } from "wouter";
import useAuthContext from "../../contexts/useAuthContext";

export default function LandingView() {

    const {isAuthenticated} = useAuthContext();
    let loginUrl = "/login";
    let registerUrl = "/register";
    if (isAuthenticated){
        loginUrl = "/";
        registerUrl = "/"
    }

    return(
        <div className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
            <header className="flex items-center gap-4">
                <h1
                    className="font-title text-5xl font-bold leading-none
                       sm:text-6xl
                       xl:text-7xl"
                >
                    GOOFY HUNT
                </h1>
                <img
                    src="img/platypus-profile.png"
                    alt="Logo Goofy Hunt"
                    className="w-16 shrink-0
                       sm:w-18
                       lg:w-20"
                />
            </header>
            <section
                className="mt-8 grid items-center gap-10
                   md:grid-cols-2
                   lg:gap-16"
            >
                <div className="order-2 flex flex-col md-order-1">
                    <div className="font-body text-lg leading-relaxed sm:text-xl lg:text-2xl">
                        <p className="mb-6">
                            Bienvenue dans votre goofy hunt.
                        </p>
                        <p className="mb-6">
                            En tant que joueur vous allez pouvoir explorer et jouer à des chasses tous plus goofy les unes que les autres.
                        </p>
                        <p>
                            Amusez vous seul ou entre amis ! 
                        </p>
                    </div>

                    <div
                        className="mt-8 flex flex-col gap-4
                           sm:flex-row"
                    >

                        <Link
                            href={loginUrl}
                            className="rounded-4xl
                               border-2 border-black
                               bg-yellow-custom
                               px-6 py-2
                               text-center
                               font-title
                               text-lg
                               transition
                               hover:scale-105"
                        >
                            SE CONNECTER
                        </Link>
                        <Link
                            href={registerUrl}
                            className="rounded-4xl
                               border-2 border-black
                               bg-yellow-custom
                               px-6 py-2
                               text-center
                               font-title
                               text-lg
                               transition
                               hover:scale-105"
                        >
                            S'INSCRIRE
                        </Link>
                    </div>
                </div>

                <div
                    className="order-1 flex justify-center
                           md:order-2"
                >
                    <img
                        src="/img/map.png"
                        alt="Carte d'une chasse au trésor"
                        className="w-full max-w-md
                               object-contain
                               md:max-w-lg
                               lg:max-w-xl"
                    />
                </div>
            </section>
        </div>
    </div>
    )
}