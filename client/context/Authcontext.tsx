import React from "react";


interface AuthContextType {
    user: {
        id: string
        email: string
        name: string
    } | null;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    isLoggedIN: boolean;
    refreshUser: () => void;
}

// ── Context ───────────────────────────────────────────────
const AuthContext = React.createContext<AuthContextType | null>(null);

// ── Provider ──────────────────────────────────────────────