import type React from "react";
import { useEffect, useState } from "react";
import type { iAuthContext } from "../types/auth";
import { AuthContext } from "./useAuthContext";
import type { User } from "../types/user";
import { getMe } from "../services/userService";

import { BACK_URL as API_URL } from "../config";

async function clearRefreshTokenCookie(): Promise<void> {
    await fetch(`${API_URL}/auth/logout`, {
        headers: {
            "Content-Type": "application/json",
        },
        method: "POST",
        credentials: "include"
    });
}

interface AuthProviderProps {
    children: React.ReactNode
}

export default function AuthProvider({children}: AuthProviderProps) {
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [currentUser, setCurrentUser] = useState< User | null>(null);
    const isAuthenticated = token != null && currentUser !== null;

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
            const data = await response.json().catch(() => null);
            const message: string | undefined = data?.message;

            throw new Error(
                message && message !== "Invalid credentials."
                    ? message
                    : "Mauvais login ou mot de passe !"
            );
        }

        const data = await response.json();
        setToken(data.token)

        try {
            const currentUserData = await getMe(data.token);
            setCurrentUser(currentUserData);
        } catch (error) {
            console.error("Erreur lors de la récupération de l'utilisateur", error);
        }
    };

    const logout = async () => {
        try{
            await clearRefreshTokenCookie();
        } catch{
            console.log("Error when logout")
        } finally{
            setToken(null);
            setCurrentUser(null);
        }
    }

    const getAvatarUrl = () => {
        if (currentUser?.avatarName) {
            return `${API_URL}/uploads/avatars/${currentUser.avatarName}`;
        }
        return `${API_URL}/img/default_avatar.svg`;
    };

    const contextValue: iAuthContext = {
        isAuthenticated,
        isLoading,
        token,
        currentUser,
        getAvatarUrl,
        login,
        logout
    }

    useEffect(() => {
        const refreshToken = async () => {
            try{
                setIsLoading(true);
                const response = await fetch(`${API_URL}/auth/refresh`, {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    method: "POST",
                    credentials: "include"
                })

                if (!response.ok){
                    if (response.status === 401) {
                        await clearRefreshTokenCookie();
                    }
                    setToken(null);
                    return;
                }

                const data = await response.json();
                setToken(data.token)
                
                const currentUserData = await getMe(data.token);
                setCurrentUser(currentUserData);
            } catch{
                setToken(null);
                setCurrentUser(null);
            } finally{
                setIsLoading(false);
            }
        }
        refreshToken()
    },[])

    if (isLoading) {
        return <span className="loading loading-spinner loading-xl"></span>;
    }

    return <AuthContext value={contextValue}>{children}</AuthContext>
}