const BASE_URL = "http://localhost:3000";

export const apiRequest = async (
    endpoint: string,
    options: RequestInit = {}
) => {
    const token = localStorage.getItem("token");

    const headers: Record<string, string> = {
        "Content-Type": "application/json",
        ...(options.headers as Record<string, string>),
    };
    if(token) {
        headers["Authorization"] = `Bearer ${token}`;
    }
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers
    });

    return res.json();
}