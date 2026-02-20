import React, { createContext, useContext, useState, useEffect } from 'react';
// Removed jwtDecode
import { GoogleOAuthProvider } from '@react-oauth/google';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('google_auth_user');
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                // Check expiry
                if (parsedUser.exp && parsedUser.exp * 1000 < Date.now()) {
                    localStorage.removeItem('google_auth_user');
                    setUser(null);
                } else {
                    setUser(parsedUser);
                }
            } catch (err) {
                console.error("Invalid token", err);
                localStorage.removeItem('google_auth_user');
            }
        }
        setLoading(false);
    }, []);

    const login = (userInfo) => {
        const userObj = { ...userInfo, exp: Math.floor(Date.now() / 1000) + 86400 }; // 24 hours expiry
        localStorage.setItem('google_auth_user', JSON.stringify(userObj));
        setUser(userObj);
    };

    const logout = () => {
        localStorage.removeItem('google_auth_user');
        setUser(null);
    };

    const value = {
        user,
        login,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
                {children}
            </GoogleOAuthProvider>
        </AuthContext.Provider>
    );
};
