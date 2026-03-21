import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '../utils/supabase';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Check active sessions on mount
        const setupSession = async () => {
            try {
                const { data: { session } } = await supabase.auth.getSession();
                if (session) {
                    await fetchProfile(session.user.id);
                }
            } catch (error) {
                console.error('Session setup error:', error);
            } finally {
                setLoading(false);
            }
        };

        setupSession();

        // 2. Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            console.log('Auth state changed event:', event);
            if (session) {
                console.log('Session updated for user:', session.user.id);
                await fetchProfile(session.user.id);
            } else {
                console.log('No session found');
                setUser(null);
                setIsAdmin(false);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async (uid) => {
        try {
            console.log('Fetching profile for:', uid);
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', uid)
                .single();

            if (error) {
                // If the error is PGRST116 (no rows found), it's likely a fresh registration
                // We don't want to log this as a scary error in the console.
                if (error.code !== 'PGRST116') {
                    console.error('Fetch Profile Error:', error.message);
                }
                return;
            }

            if (data) {
                console.log('Profile found:', data.name, 'Is Admin:', data.is_admin);
                setUser(data);
                setIsAdmin(data.is_admin === true);
            } else {
                console.log('No profile data found for user');
            }
        } catch (error) {
            console.error('fetchProfile Exception:', error);
        }
    };

    const register = async (userData) => {
        console.log('Registering with:', userData.email);

        // 1. Auth SignUp
        const { data, error } = await supabase.auth.signUp({
            email: userData.email,
            password: userData.password,
            options: {
                data: {
                    full_name: userData.name,
                }
            }
        });

        if (error) {
            console.error('Supabase Auth Error:', error.message);
            throw error;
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
                posting_loc: userData.posting_loc || userData.postingLoc,
                is_admin: false,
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
            is_admin: false,
        };

        setUser(profileData);
        setIsAdmin(false);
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
        await supabase.auth.signOut();
        setUser(null);
        setIsAdmin(false);
    };

    const resetPassword = async (email) => {
        console.log('Requesting password reset for:', email);
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) {
            console.error('Supabase Reset Password Error:', error.message);
            throw error;
        }
    };

    const updateProfile = async (updates) => {
        try {
            console.log('Updating profile with:', updates);
            const { error } = await supabase
                .from('profiles')
                .update({
                    name: updates.name,
                    number: updates.number,
                    posting_loc: updates.postingLoc || updates.posting_loc, // map UI field to DB field
                })
                .eq('id', user.id);

            if (error) throw error;

            // Sync local state
            const updatedUser = {
                ...user,
                name: updates.name,
                number: updates.number,
                posting_loc: updates.postingLoc || updates.posting_loc
            };
            setUser(updatedUser);
            return { success: true };
        } catch (error) {
            console.error('Update Profile Error:', error.message);
            throw error;
        }
    };

    const requestAdminStatus = async () => {
        try {
            // 1. Check if a pending request already exists
            const { data: existing, error: checkError } = await supabase
                .from('admin_requests')
                .select('*')
                .eq('user_id', user.id)
                .eq('status', 'pending')
                .maybeSingle();

            if (existing) {
                return { success: true, alreadyExists: true };
            }

            // 2. Submit new request
            const { error: submitError } = await supabase
                .from('admin_requests')
                .insert({
                    user_id: user.id,
                    user_name: user.name,
                    user_email: user.email,
                    status: 'pending'
                });

            if (submitError) throw submitError;
            return { success: true };
        } catch (error) {
            console.error('Request Admin Error:', error.message);
            throw error;
        }
    };

    const fetchAdminRequests = async () => {
        try {
            const { data, error } = await supabase
                .from('admin_requests')
                .select('*')
                .eq('status', 'pending')
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data;
        } catch (error) {
            console.error('Fetch Admin Requests Error:', error.message);
            throw error;
        }
    };

    const updateAdminRequestStatus = async (requestId, targetUserId, status) => {
        try {
            // 1. Update the request status
            const { error: requestError } = await supabase
                .from('admin_requests')
                .update({ status })
                .eq('id', requestId);

            if (requestError) throw requestError;

            // 2. If approved, update the profile is_admin flag
            if (status === 'approved') {
                const { error: profileError } = await supabase
                    .from('profiles')
                    .update({ is_admin: true })
                    .eq('id', targetUserId);

                if (profileError) throw profileError;
            }

            return { success: true };
        } catch (error) {
            console.error('Update Admin Request Error:', error.message);
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAdmin,
            loading,
            login,
            logout,
            register,
            updateProfile,
            resetPassword,
            requestAdminStatus,
            fetchAdminRequests,
            updateAdminRequestStatus
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
