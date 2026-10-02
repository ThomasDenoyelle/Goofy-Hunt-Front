import type React from "react";
import { useState } from "react";
import type { iAuthContext } from "../types/auth";
import { AuthContext } from "./useAuthContext";

const API_URL = "http://127.0.0.1:8000/api";

interface AuthProviderProps {
    children: React.ReactNode
}

export default function AuthProvider({children}: AuthProviderProps) {
    const [token, setToken] = useState<string | null>(null);
    const isAuthenticated = token != null;

    const login = async (emailInput: string, passwordInput: string) => {
        const response = await fetch(`${API_URL}/auth`, {
            body: JSON.stringify({ email: emailInput, password: passwordInput }),
            headers: {
                "Content-Type": "application/json",
            },
            method: "POST",
            credentials: "include"
        })

        if (!response.ok){
            throw new Error("Incorrect login informations");
        }

        const data = await response.json();
        setToken(data.token)
    };

    const logout = () => {
        setToken(null)
    }

    const contextValue: iAuthContext = {
        isAuthenticated,
        login,
        logout
    }

    return <AuthContext value={contextValue}>{children}</AuthContext>
}