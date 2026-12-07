//Auth Storage
const TOKEN_KEY = "token"
const USER_KEY = "user"

export interface storedUser {
    id: string,
    email: string,
    userName: string,
    createdAt: string
}

// ── Token ─────────────────────────────────────────────────

// Retrieve the authentication token.
export const getToken = () => {
    // server main run krega toh null return hoga
    if (typeof window === "undefined") return null;
    return localStorage.getItem(TOKEN_KEY);
}

//Store the authentication token.
export const setToken = (token: string): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(TOKEN_KEY, token)
}

// used during logout.
export const removeToken = (): void => {
    localStorage.removeItem(TOKEN_KEY)
}

// ── User ──────────────────────────────────────────────────

// retrieve stored user information.
export const getStoredUser = (): storedUser | null => {
    if (typeof window === "undefined") return null;
    try {
        const raw = localStorage.getItem(USER_KEY)
        return raw ? JSON.parse(raw) : null

    }
    catch {
        return null;
    }
}

// Store user information.
export const setStoredUSer = (user: storedUser): void => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

// Remove only the stored user information.
export const removeStoredUser = (): void => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(USER_KEY);
}

// Clear all authentication-related information.
export const clearAuth = (): void => {
    removeToken();
    removeStoredUser();
};

// heck whether a token exists.
export const isAuthenticated = (): boolean => !!getToken();