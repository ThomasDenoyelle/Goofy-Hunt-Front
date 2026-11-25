import { useState } from "react";
import useAuthContext from "../../contexts/useAuthContext";
import { Link, Redirect } from "wouter";
import { registerUser } from "../../services/userService";

const DEFAULT_ERROR = "Une erreur est survenue lors de l'inscription.";

function getRegisterErrorMessage(error: unknown): string {
    if (!(error instanceof Error)) return DEFAULT_ERROR;

    const match = error.message.match(/^Erreur API \((\d+)\) : ([\s\S]*)$/);
    if (!match) return DEFAULT_ERROR;

    try {
        const body = JSON.parse(match[2]);
        const violations: { message: string }[] = body.violations ?? [];
        if (violations.length > 0) {
            return violations.map((violation) => violation.message).join(" ");
        }
    } catch {
        //
    }

    return DEFAULT_ERROR;
}

export default function RegisterView() {
    const [firstNameInput, setFirstNameInput] = useState<string>("");
    const [lastNameInput, setLastNameInput] = useState<string>("");
    const [emailInput, setEmailInput] = useState<string>("");
    const [passwordInput, setPasswordInput] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);

    const { isAuthenticated } = useAuthContext();

    if (isAuthenticated) {
        return <Redirect to="/" replace />;
    }

    async function handleSubmit(event: React.SyntheticEvent): Promise<void> {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            await registerUser({
                firstname: firstNameInput,
                lastname: lastNameInput,
                email: emailInput,
                password: passwordInput,
            });
            setRegisteredEmail(emailInput);
        } catch (error) {
            console.error("Erreur d'inscription", error);
            setError(getRegisterErrorMessage(error));
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-0 flex items-center justify-center px-4 py-2 flex-1">
            <div className="w-full max-w-6xl flex-1">
                <h1 className="text-4xl md:text-6xl font-black uppercase text-base-content mb-8 tracking-wide text-center">
                    Création de votre profil
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-7 bg-base-100 border-4 border-secondary rounded-3xl p-6 sm:p-10 shadow-sm">
                        
                        {registeredEmail ? (
                            <div className="flex flex-col items-center gap-4 text-center">
                                <i className="fa-solid fa-envelope-circle-check text-5xl text-secondary" aria-hidden="true"></i>
                                <h2 className="text-2xl font-black">Compte créé !</h2>
                                <p className="text-base-content/80">
                                    Un e-mail de confirmation a été envoyé à{" "}
                                    <strong>{registeredEmail}</strong>. Cliquez sur le lien qu'il contient
                                    pour activer votre compte, puis connectez-vous.
                                </p>
                                <Link
                                    href="/login"
                                    className="btn btn-secondary text-secondary-content font-bold text-lg px-12 rounded-full border-none shadow-md h-auto py-3 normal-case"
                                >
                                    Se connecter
                                </Link>
                            </div>
                        ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && (
                                <div role="alert" className="alert alert-error rounded-xl font-semibold">
                                    <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                                    <span>{error}</span>
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-lg font-bold text-secondary mb-1">Prénom</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="ex: John"
                                        className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                                        value={firstNameInput}
                                        onChange={(e) => setFirstNameInput(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-lg font-bold text-secondary mb-1">Nom</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="ex: Doe"
                                        className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                                        value={lastNameInput}
                                        onChange={(e) => setLastNameInput(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-lg font-bold text-secondary mb-1">Platypus email</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="nom.prenom@univ-reims.fr"
                                    className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                                    value={emailInput}
                                    onChange={(e) => setEmailInput(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-lg font-bold text-secondary mb-1">Mot de passe</label>
                                <input
                                    type="password"
                                    required
                                    placeholder="Votre mot de passe"
                                    className="w-full bg-base-200 border-2 border-secondary/60 rounded-xl px-4 py-2.5 text-base-content placeholder-base-content/50 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                                    value={passwordInput}
                                    onChange={(e) => setPasswordInput(e.target.value)}
                                />
                            </div>

                            <div className="pt-2 flex justify-center">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="btn btn-secondary text-secondary-content font-bold text-lg px-12 rounded-full border-none shadow-md h-auto py-3 hover:scale-95 transition-transform normal-case disabled:opacity-50"
                                >
                                    {isLoading ? "Inscription en cours..." : "S'inscrire"}
                                </button>
                            </div>

                            <div className="text-center pt-2">
                                <Link href="/login" className="text-sm font-bold text-base-content underline hover:opacity-80">
                                    Vous avez déjà un compte ? Connectez-vous !
                                </Link>
                            </div>
                        </form>
                        )}

                    </div>

                    <div className="hidden md:flex md:col-span-5 justify-center items-center relative select-none">
                        <img
                            src="/img/platypus.png"
                            alt="Platypus mascot"
                            className="w-full max-w-sm lg:max-w-md object-contain transform"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}