const BASE_URL = "http://127.0.0.1:8000";

export async function apiGet(path) {
    const res = await fetch(`${BASE_URL}${path}`);
    if (!res.ok) throw new Error("Server error: " + res.status);
    return await res.json();
}


export const getOrders = () => apiGet("/order/");
export const getServices = () => apiGet("/service/");
export const getTransports = () => apiGet("/transport/");
export const getUsers = () => apiGet("/users/");

