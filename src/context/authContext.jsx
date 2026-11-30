
// context/AuthContext.jsx

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useMemo,
} from "react";

import RESTClient from "../services/RESTClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        RESTClient.get("auth/authenticate")
            .then((res) => setUser(res.data))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = async () => {
        try {
            await RESTClient.post("auth/logout");
        } finally {
            setUser(null);
            window.location.href = "/";
        }
    };

    const roles = user?.roles ?? [];

    const hasRole = (role) => {
        return roles.some(
            (userRole) =>
                userRole.replace(/^ROLE_/, "") ===
                role.replace(/^ROLE_/, "")
        );
    };

    const value = useMemo(() => ({
        user,
        isAuthenticated: !!user,
        username: user?.username,
        roles,
        isAdmin: hasRole("ADMIN"),
        isContentManager: hasRole("CONTENT_MANAGER"),
        hasRole,
        loading,
        login,
        logout,
    }), [user, loading]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-screen gap-3">
                <div className="w-10 h-10 border-4 border-gray-300 border-t-praapti-indigo rounded-full animate-spin" />
                <p className="text-sm text-gray-500">Loading...</p>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
};
