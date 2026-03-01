import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../utils/supabase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const testConnection = async () => {
            try {
                const { error } = await supabase.from('profiles').select('count', { count: 'exact', head: true });
                if (error) {
                    console.log('Supabase Connection Test (Profiles):', error.message);
                } else {
                    console.log('Supabase Connection Test: SUCCESS');
                }
            } catch (err) {
                console.log('Supabase Connection Test (Catch):', err.message);
            }
        };
        testConnection();

        // Check active sessions and sets the user
        const setupSession = async () => {
            console.log('Setting up initial session...');
            const { data: { session }, error } = await supabase.auth.getSession();
            if (error) console.error('Get initial session error:', error);
            if (session) {
                console.log('Session found for user:', session.user.id);
                await fetchProfile(session.user.id);
            } else {
                console.log('No initial session found');
                setLoading(false);
            }
        };

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            console.log('Auth state changed event:', event);
            if (session) {
                console.log('Session updated for user:', session.user.id);
                await fetchProfile(session.user.id);
            } else {
                console.log('Session cleared');
                setUser(null);
                setIsAdmin(false);
                setLoading(false);
            }
        });

        setupSession();
        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async (userId) => {
        try {
            console.log('Fetching profile for:', userId);
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (error) {
                // If profile doesn't exist yet (race condition during registration), don't error out loudly
                if (error.code === 'PGRST116') {
                    console.log('Profile not found yet (expected during registration)');
                } else {
                    console.error('Fetch Profile Error:', error.message);
                }
                setLoading(false);
                return;
            }

            if (data) {
                console.log('Profile found:', data.name, 'Role:', data.role);
                setUser(data);
                setIsAdmin(data.role === 'Admin');
            } else {
                console.log('No profile data found for user');
            }
        } catch (e) {
            console.error('Error in fetchProfile catch:', e);
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        if (!userData.email.endsWith('@gainwellindia.com')) {
            throw new Error('Official @gainwellindia.com email required.');
        }

        // 1. Sign up with Supabase Auth
        console.log('Registering with:', userData.email);
        const { data, error: authError } = await supabase.auth.signUp({
            email: userData.email,
            password: userData.password,
        });

        if (authError) {
            console.error('Supabase Auth Error Object:', JSON.stringify(authError, null, 2));
            console.error('Supabase Auth Error Message:', authError.message);
            throw authError;
        }
        if (!data.user) {
            console.error('Registration failed: No user returned');
            throw new Error('Registration failed');
        }

        // 2. Create Profile in DB
        console.log('Creating profile for user:', data.user.id);
        const { error: profileError } = await supabase
            .from('profiles')
            .insert({
                id: data.user.id,
                name: userData.name,
                email: userData.email,
                number: userData.number,
                posting_loc: userData.posting_loc || userData.postingLoc, // support both just in case
                role: userData.email.includes('admin') ? 'Admin' : 'Normal',
            });

        if (profileError) {
            console.error('Supabase Profile Error:', profileError);
            throw profileError;
        }

        // 3. Automatic Login: Set local state immediately after profile is confirmed
        const profileData = {
            id: data.user.id,
            name: userData.name,
            email: userData.email,
            number: userData.number,
            posting_loc: userData.posting_loc || userData.postingLoc,
            role: userData.email.includes('admin') ? 'Admin' : 'Normal',
        };

        setUser(profileData);
        setIsAdmin(profileData.role === 'Admin');
        console.log('Automatic login successful for:', profileData.email);
    };

    const login = async (email, password) => {
        console.log('Attempting login for:', email);
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            console.error('Supabase Login Error:', error.message);
            throw error;
        }
        console.log('Login successful, user id:', data.user?.id);
    };

    const logout = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    };

    const updateProfile = async (updatedData) => {
        try {
            const { error } = await supabase
                .from('profiles')
                .update({
                    name: updatedData.name,
                    number: updatedData.number,
                    posting_loc: updatedData.postingLoc
                })
                .eq('id', user.id);

            if (error) throw error;

            // Update local state to match DB schema
            setUser(prev => ({
                ...prev,
                name: updatedData.name,
                number: updatedData.number,
                posting_loc: updatedData.postingLoc
            }));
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
