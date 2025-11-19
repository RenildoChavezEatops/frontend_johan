export const API_URL = process.env.NEXT_PUBLIC_DJANGO_URL;

export async function loginRequest(email: string, password: string) {
    const res = await fetch(`${API_URL}/api/users/login/`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });

    if (!res.ok) throw new Error("Credenciales incorrectas");
    return await res.json();
}

export async function registerRequest(data: object) {
    const res = await fetch(`${API_URL}/api/users/register/`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error("Error en el registro");
    return await res.json();
}

export async function logoutRequest() {
    await fetch(`${API_URL}/api/users/logout/`, {
        method: "POST",
        credentials: "include",
    });
}

export async function fetchChats() {
    const res = await fetch(`${API_URL}/api/messaging/get-chats/`, {
        credentials: "include"
    });
    if (!res.ok) throw new Error("fetchChats failed");
    return res.json();
}

export async function fetchMessages(wspId: string, page = 10) {
    const res = await fetch(`${API_URL}/api/messaging/get-messages/?page=${page}&wspId=${wspId}`, {
        credentials: "include"
    });
    if (!res.ok) throw new Error("fetchMessages failed");
    return res.json();
}

export async function saveMessage(chat_id: string, to: string, message: string) {
    const res = await fetch(`${API_URL}/send/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ chat_id, to, message }),
    });
    if (!res.ok) throw new Error("send failed");
    return res.json();
}
