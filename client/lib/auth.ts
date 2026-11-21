const TOKEN_KEY = "token"
const USER_KEY = "user"

export interface storedUser {
    id: string,
    email: string,
    name: string
}

// Retrieve the authentication token.
export const getToken = () => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(TOKEN_KEY);
}

//Store the authentication token.
export const setToken = (token: string): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(TOKEN_KEY, token)
}

export const removeToken = (): void => {
    localStorage.removeItem(TOKEN_KEY)
}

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

export const setStoredUSer = (user: storedUser): void => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export const removeStoredUser = (): void => {
    localStorage.removeItem(USER_KEY);
};

export const clearAuth = (): void => {
    removeToken();
    removeStoredUser();
};

export const isAuthenticated = (): boolean => !!getToken();