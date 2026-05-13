import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
    checkAuth,
    getProfile,
    login as loginRequest,
    register as registerRequest,
    resetSessionHeader,
} from "./authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function bootstrapAuth() {
            setIsLoading(true);

            try {
                const authenticated = await checkAuth();

                if (!authenticated) {
                    if (!isMounted) {
                        return;
                    }

                    setUser(null);
                    setIsAuthenticated(false);
                    resetSessionHeader();
                    return;
                }

                const profile = await getProfile();

                if (!isMounted) {
                    return;
                }

                setUser(profile);
                setIsAuthenticated(true);
            } catch (error) {
                if (!isMounted) {
                    return;
                }

                setUser(null);
                setIsAuthenticated(false);
                resetSessionHeader();
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        bootstrapAuth();

        return () => {
            isMounted = false;
        };
    }, []);

    async function login(credentials) {
        const authPayload = await loginRequest(credentials);
        const profile = await getProfile();

        setUser(profile);
        setIsAuthenticated(true);

        return {
            authPayload,
            profile,
        };
    }

    async function register(payload) {
        return registerRequest(payload);
    }

    async function refreshProfile() {
        const profile = await getProfile();
        setUser(profile);
        setIsAuthenticated(true);
        return profile;
    }

    const value = useMemo(
        () => ({
            user,
            isAuthenticated,
            isLoading,
            login,
            register,
            refreshProfile,
        }),
        [isAuthenticated, isLoading, user],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth должен использоваться внутри AuthProvider.");
    }

    return context;
}