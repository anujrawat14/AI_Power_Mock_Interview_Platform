import React, { useState } from "react";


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
    const [token, setTokenState] = useState<string | null>(null);
}