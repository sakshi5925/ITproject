import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState(null);

    const isAuthenticated = !!token;

    const login = (jwtToken) => {
        localStorage.setItem("token", jwtToken);
        setToken(jwtToken);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    };

    useEffect(() => {
        if (!token) {
            setUser(null);
            return;
        }

        try {
            const decoded = JSON.parse(atob(token.split(".")[1]));
            setUser(decoded);
        } catch (err) {
            console.error("Invalid token", err);
            logout();
        }
    }, [token]);



    return (
        <AuthContext.Provider
            value={{
                token,
                user,
                setUser,
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);