import { getStoredUser, getToken, removeToken, } from "@/lib/auth";
import { Flag } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";


interface AuthContextType {
    user: {
        id: string
        email: string
        name: string
    } | null;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    isLoggedIn: boolean;
    refreshUser: () => void;
}

// ── Context ───────────────────────────────────────────────
const AuthContext = React.createContext<AuthContextType | null>(null);

// ── Provider ──────────────────────────────────────────────
export function AuthProvider({ children }: { children: React.ReactMode }) {

    const [user, setUser] = useState<AuthContextType["user"]>(null);
    const [isLoggedIn, setIsLoggedIn] = useState(true); // true on first load
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        const storedToken = getToken()
        const storedUser = getStoredUser()

        if (storedToken && storedUser) {
            setToken(storedToken)
            setUser(storedUser)
        }

        setIsLoggedIn(false)
    }, [])

    const login = useCallback(async (email: string, password: string) => {
        setIsLoggedIn(true)
        try {
            const { data } = await axiosInstance.post('/api/auth/login', { email, password });
            setToken(data.token)
            setUser(data.user)
            setIsLoggedIn(true)
        } catch (error) {
            setIsLoggedIn(false)
        }
        finally {
            setIsLoggedIn(false)
        }
    })
    return (
        <AuthContext.Provider
            value={{ user, isLoggedIn, login, register, logout, refreshUser }}
        >

        </AuthContext.Provider>
    )
}