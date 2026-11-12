import { Link } from "wouter";
import useAuthContext from "../../contexts/useAuthContext";

export default function HomeView() {
    const { currentUser } = useAuthContext();

    return (
        <div className="hero">
            <div className="hero-content flex-col lg:flex-row-reverse gap-10 lg:gap-16 w-full max-w-6xl mx-auto px-5 py-8">
                
                <img
                    src="/img/map.png"
                    alt="Carte d'une chasse au trésor"
                    className="w-full max-w-sm md:max-w-md lg:max-w-lg object-contain"
                />

                <div className="flex-1">
                    <h1 className="font-title text-4xl sm:text-6xl font-bold leading-none mb-6 text-center">
                        Bonjour {currentUser?.firstname}
                    </h1>
                    
                    <div className="font-body text-lg sm:text-xl lg:text-2xl leading-relaxed space-y-4 mb-8">
                        <p>
                            Bienvenue dans votre goofy hunt.
                        </p>
                        <p>
                            En tant que joueur vous allez pouvoir explorer et jouer à des chasses toutes plus goofy les unes que les autres.
                        </p>
                        <p>
                            Amusez-vous seul ou entre amis !
                        </p>
                    </div>

                    <Link
                        href="/hunts"
                        className="btn bg-primary hover:bg-primary/80 border-2 text-white border-black rounded-full font-title text-lg px-8 hover:scale-105 transition-transform"
                    >
                        EXPLORER LES HUNTS
                    </Link>
                </div>
            </div>
        </div>
    )
}