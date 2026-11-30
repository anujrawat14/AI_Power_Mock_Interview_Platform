
"use client"

import {
    getStoredUser,
    getToken,
    setStoredUSer,
    setToken,
    storedUser,
    clearAuth
} from "@/lib/auth";

import { useRouter } from "next/navigation";
import axiosInstance from "@/lib/axios";

import React, {
    useCallback,
    useEffect,
    useState,
    useMemo,
    createContext
} from "react";


interface AuthContextType {
    user: storedUser | null;
    token: string | null;
    isLoading: boolean;
    isLoggedIn: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (userName: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    refreshUser: () => Promise<void>;
}

// Context
const AuthContext = createContext<AuthContextType | null>(null);

// Provider
export function AuthProvider({ children }: { children: React.ReactNode }) {

    const router = useRouter();

    const [user, setUser] = useState<storedUser | null>(null);
    const [token, setTokenState] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Initialize authentication
    useEffect(() => {
        const storedToken = getToken();
        const storedUser = getStoredUser();

        if (storedToken && storedUser) {
            setTokenState(storedToken);
            setUser(storedUser);
        }

        setIsLoading(false);
    }, []);

    // Login
    const login = useCallback(async (email: string, password: string) => {
        setIsLoading(true);

        try {
            const { data } = await axiosInstance.post("/api/auth/login", {
                email,
                password
            });

            setTokenState(data.token);
            setUser(data.user);

            setToken(data.token);
            setStoredUSer(data.user);

            router.push("/dashboard");

        } finally {
            setIsLoading(false);
        }
    }, [router]);

    // Register
    const register = useCallback(async (
        userName: string,
        email: string,
        password: string
    ) => {
        setIsLoading(true);

        try {
            const { data } = await axiosInstance.post("/api/auth/register", {
                userName: userName,
                email,
                password
            });

            setToken(data.token);
            setStoredUSer(data.user);

            setTokenState(data.token);
            setUser(data.user);

            router.push("/dashboard");

        } finally {
            setIsLoading(false);
        }
    }, [router]);

    // Logout
    const logout = useCallback(() => {
        clearAuth();

        setTokenState(null);
        setUser(null);

        router.push("/");
    }, [router]);

    // Refresh User
    const refreshUser = useCallback(async () => {
        try {
            const { data } = await axiosInstance.get("/api/auth/me");

            setStoredUSer(data.user);
            setUser(data.user);

        } catch {
            logout();
        }
    }, [logout]);

    // Context Value
    const value = useMemo<AuthContextType>(
        () => ({
            user,
            token,
            isLoading,
            isLoggedIn: !!token && !!user,
            login,
            register,
            logout,
            refreshUser
        }),
        [user, token, isLoading, login, register, logout, refreshUser]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export { AuthContext };
