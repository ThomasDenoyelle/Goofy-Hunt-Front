import { useState } from "react";
import useAuthContext from "../../contexts/useAuthContext";
import { Link, Redirect, useLocation } from "wouter";


export default function LoginView() {
    const [emailInput, setEmailInput] = useState<string>("");
    const [passwordInput, setPasswordInput] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const {login, isAuthenticated} = useAuthContext();
    const [, setLocation] = useLocation();

    if (isAuthenticated) {
        return <Redirect to="/" replace />;
    }

    async function handleSubmit(event: React.SyntheticEvent): Promise<void> {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            await login(emailInput, passwordInput);
            setLocation("/");
        } catch (error) {
            console.error("Erreur de connexion", error);
            setError(
                error instanceof Error
                    ? error.message
                    : "Mauvais login ou mot de passe !"
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (

      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-8 flex-1">
        <div className="w-full max-w-6xl">
            <h1 className="text-4xl md:text-6xl font-black uppercase text-base-content mb-8 tracking-wide text-center">
                Se connecter
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 bg-base-100 border-4 border-secondary rounded-3xl p-6 sm:p-10 shadow-sm">
                    <form method="post" className="space-y-6" onSubmit={handleSubmit}>
                        {isLoading ?? (
                          <div className="text-sm font-semibold text-base-content/80">
                                Connecté en tant que, 
                                <a href="" className="text-secondary underline hover:opacity-80">Déconnexion</a>
                            </div>
                        )}

                        {error && (
                            <div role="alert" className="alert alert-error rounded-xl font-semibold">
                                <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                                <span>{error}</span>
                            </div>
                        )}

                        <div>
                            <label htmlFor="username" className="block text-lg font-bold text-secondary mb-1">
                                Platypus email
                            </label>
                            <input
                                type="email"
                                id="username"
                                className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                                autoComplete="email"
                                required
                                autoFocus
                                name="email"
                                placeholder="user@goofy.com"
                                onChange={(event) => {
                                  setEmailInput(event.target.value);
                                }}
                                value={emailInput}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-lg font-bold text-secondary mb-1">
                                Mot de passe
                            </label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Password..."
                                id="password"
                                className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                                autoComplete="current-password"
                                required
                                onChange={(event) => {
                                  setPasswordInput(event.target.value);
                                }}
                                value={passwordInput}
                            />
                        </div>

                        <div className="pt-2 flex justify-center">
                            <button
                                type="submit"
                                className="btn btn-secondary text-secondary-content font-bold text-lg px-12 rounded-full border-none shadow-md h-auto py-3 hover:scale-95 transition-transform normal-case"
                            >
                                {isLoading ? "Connexion en cours..." : "Se connecter"}
                            </button>
                        </div>

                        <div className="text-center pt-2">
                            <Link href="/register" className="text-sm font-bold text-base-content underline hover:opacity-80">
                                Vous n'avez pas de compte ? Créez-en un !
                            </Link>
                        </div>
                    </form>
                </div>

                <div className="hidden md:flex md:col-span-5 justify-center items-center relative select-none">
                    <img
                        src="/img/platypus.png"
                        alt="Platypus mascot"
                        className="w-full max-w-sm lg:max-w-md object-contain"
                    />
                </div>
            </div>
        </div>
    </div>
    
  );

}
