import type { User } from "../types/user";
import { apiFetch } from "./api";
import { fetchPage } from "./pagination";
import type { ApiPlatformCollection, PaginatedResult } from "./pagination";
import type { SortDirection } from "../types/hunt";

export async function getUsers(): Promise<User[]> {
    const data = await apiFetch<ApiPlatformCollection<User>>(
        "/users"
    )

    return data.member ?? data["hydra:member"] ?? []
}

/**
 * Une page d'utilisateurs, paginée par l'API.
 * La recherche porte sur le prénom OU le nom (paramètre "search" côté back).
 */
export async function getUsersPage(
    page: number,
    search?: string,
    order: SortDirection = "asc"
): Promise<PaginatedResult<User>> {
    const params = new URLSearchParams({ page: String(page), order });

    if (search) {
        params.set("search", search);
    }

    return fetchPage<User>("/users", params);
}

export async function registerUser({
    email,
    password,
    firstname,
    lastname,
}: {
    email: string;
    password: string;
    firstname: string;
    lastname: string;
}): Promise<User> {

    const data = await apiFetch<User>(
        "/users",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/ld+json",
                "Accept": "application/ld+json"
            },
            body: JSON.stringify({
                email: email,
                password: password,
                firstname: firstname,
                lastname: lastname
            })
        }
    )
    return data;
}

export async function getUser(userId: number, token: string): Promise<User> {
    const data = await apiFetch<User>(
        `/users/${userId}`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    )
    return data;
}

export function getPublicAvatarUrl(avatarName?: string | null): string {
    if (avatarName) {
        return `http://localhost:8000/uploads/avatars/${avatarName}`;
    }
    return "http://localhost:8000/img/default_avatar.png";
}

export async function getMe(token: string): Promise<User> {
    const data = await apiFetch<User>(
        "/me", {
            headers: {
            "Authorization": `Bearer ${token}`
        }
        }

    )

    return data;
}

const API_URL = "http://localhost:8000/api";

export async function setUserAvatar(file: File, token: string): Promise<{avatarName: string}> {
    const formData = new FormData();
    formData.append("avatarFile", file);

    const response = await fetch(`${API_URL}/me/avatar`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
        },
        body: formData
    });

    if (!response.ok) {
        throw new Error("Erreur lors de la mise à jour de l'avatar");
    }

    return response.json();
}

export async function deleteUserAvatar(token: string): Promise<void> {
    const response = await fetch(`${API_URL}/me/avatar`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`,
        }
    });

    if (!response.ok) {
        throw new Error("Erreur lors de la suppression de l'avatar");
    }
}

export async function updateUserProfile(
    userId: number,
    data: { firstname: string; lastname: string; email: string },
    token: string
): Promise<User> {
    const response = await fetch(`${API_URL}/users/${userId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/merge-patch+json",
            "Accept": "application/ld+json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Erreur lors de la mise à jour du profil");
    }

    return response.json();
}

export async function deleteUser(userId: number, token: string): Promise<void> {
    const response = await fetch(`${API_URL}/users/${userId}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`,
        }
    });

    if (!response.ok) {
        throw new Error("Erreur lors de la suppression du compte");
    }
}
