import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load user session on boot
        const loadSession = async () => {
            try {
                const savedUser = await AsyncStorage.getItem('@user_session');
                if (savedUser) {
                    const parsedUser = JSON.parse(savedUser);
                    setUser(parsedUser);
                    setIsAdmin(parsedUser.email.includes('admin') || parsedUser.role === 'Admin');
                }
                // Seed default admin specifically if it doesn't exist
                const storedUsers = await AsyncStorage.getItem('@users');
                const currentUsers = storedUsers ? JSON.parse(storedUsers) : [];

                if (!currentUsers.find(u => u.email === 'admin@gainwellindia.com')) {
                    const defaultAdmin = {
                        name: 'System Admin',
                        email: 'admin@gainwellindia.com',
                        password: 'admin123',
                        number: '0000000000',
                        postingLoc: 'Kolkata Head Office',
                        role: 'Admin'
                    };
                    currentUsers.push(defaultAdmin);
                    await AsyncStorage.setItem('@users', JSON.stringify(currentUsers));
                }
            } catch (e) {
                console.error('Failed to load session');
            } finally {
                setLoading(false);
            }
        };
        loadSession();
    }, []);

    const register = async (userData) => {
        if (!userData.email.endsWith('@gainwellindia.com')) {
            throw new Error('Official @gainwellindia.com email required.');
        }

        // In a real app, this would hit an API
        // For now, we simulate success and save to local storage
        const newUser = {
            ...userData,
            role: userData.email.includes('admin') ? 'Admin' : 'Normal',
        };

        // Simulate user database (simplified)
        const existingUsers = await AsyncStorage.getItem('@users');
        const users = existingUsers ? JSON.parse(existingUsers) : [];

        if (users.find(u => u.email === userData.email)) {
            throw new Error('User already exists. Please Sign In.');
        }

        users.push(newUser);
        await AsyncStorage.setItem('@users', JSON.stringify(users));

        // Auto-login after registration
        setUser(newUser);
        setIsAdmin(newUser.role === 'Admin');
        await AsyncStorage.setItem('@user_session', JSON.stringify(newUser));
    };

    const login = async (email, password) => {
        const existingUsers = await AsyncStorage.getItem('@users');
        const users = existingUsers ? JSON.parse(existingUsers) : [];

        const foundUser = users.find(u => u.email === email && u.password === password);

        if (!foundUser) {
            throw new Error('Invalid email or password.');
        }

        setUser(foundUser);
        setIsAdmin(foundUser.role === 'Admin');
        await AsyncStorage.setItem('@user_session', JSON.stringify(foundUser));
    };

    const logout = async () => {
        setUser(null);
        setIsAdmin(false);
        await AsyncStorage.removeItem('@user_session');
    };

    const updateProfile = async (updatedData) => {
        try {
            const updatedUser = { ...user, ...updatedData };

            // 1. Update AsyncStorage for the current user session
            await AsyncStorage.setItem('@user_session', JSON.stringify(updatedUser));

            // 2. Update the "database" of all users
            const storedUsers = await AsyncStorage.getItem('@users');
            if (storedUsers) {
                const users = JSON.parse(storedUsers);
                const updatedUsers = users.map(u =>
                    u.email === user.email ? { ...u, ...updatedData } : u
                );
                await AsyncStorage.setItem('@users', JSON.stringify(updatedUsers));
            }

            // 3. Update local state
            setUser(updatedUser);
        } catch (error) {
            throw new Error('Failed to update profile');
        }
    };

    return (
        <AuthContext.Provider value={{ user, isAdmin, loading, login, register, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
