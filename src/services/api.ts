const API_URL = "http://localhost:8000/api";

export async function apiFetch<T>(
    endpoint: string,
    options: RequestInit = {},
    token?: string | null
): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/ld+json",
            Accept: "application/ld+json",
            ...(token && {
                Authorization: `Bearer ${token}`,
            }),
            ...options.headers,
        },
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Erreur API (${response.status}) : ${error}`);
    }
    if (response.status === 204) {
        return undefined as T;
    }

    return response.json();
}