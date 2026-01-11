import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check local storage for persisted session
        const storedUser = localStorage.getItem('insiightify_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock login logic - accept any email for prototype
        const mockUser = {
            name: email.split('@')[0],
            email: email,
            role: 'Creator', // Default to Creator for login, Signup will specify
            avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=8b5cf6&color=fff`
        };
        setUser(mockUser);
        setIsAuthenticated(true);
        localStorage.setItem('insiightify_user', JSON.stringify(mockUser));
        return true;
    };

    const signup = (name, email, password, role) => {
        const mockUser = {
            name,
            email,
            role,
            avatar: `https://ui-avatars.com/api/?name=${name}&background=${role === 'Business' ? 'ec4899' : '8b5cf6'}&color=fff`
        };
        setUser(mockUser);
        setIsAuthenticated(true);
        localStorage.setItem('insiightify_user', JSON.stringify(mockUser));
        return true;
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('insiightify_user');
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
