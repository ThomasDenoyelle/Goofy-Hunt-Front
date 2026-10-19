import { useState } from "react";
import useAuthContext from "../../contexts/useAuthContext";
import { Redirect, useLocation } from "wouter";


export default function LoginView() {
    const [emailInput, setEmailInput] = useState<string>("");
    const [passwordInput, setPasswordInput] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const {login, isAuthenticated} = useAuthContext();
    const [, setLocation] = useLocation();

    if (isAuthenticated) {
        return <Redirect to="/" replace />;
    }

    async function handleSubmit(event: React.SyntheticEvent): Promise<void> {
        event.preventDefault();
        setIsLoading(true);

        try {
            await login(emailInput, passwordInput);
            setLocation("/");
        } catch (error) {
            console.error("Erreur de connexion", error);
            alert("Mauvais login ou mot de passe !");
        } finally {
            setIsLoading(false);
        }
    }

    return (
    <form onSubmit={handleSubmit} className="loginForm">
      <h1>Connexion</h1>
      <input
        type="text"
        name="email"
        placeholder="user@goofy.com"
        onChange={(event) => {
          setEmailInput(event.target.value);
        }}
        value={emailInput}
      />
      <input
        type="password"
        name="password"
        placeholder="Password..."
        onChange={(event) => {
          setPasswordInput(event.target.value);
        }}
        value={passwordInput}
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Connexion en cours..." : "Se connecter"}
      </button>
    </form>
  );

}