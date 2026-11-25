export const BACK_URL: string = (
    import.meta.env.VITE_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

export const API_URL = `${BACK_URL}/api`;
