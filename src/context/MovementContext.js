import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../utils/supabase';
import { useAuth } from './AuthContext';

const MovementContext = createContext();

export const MovementProvider = ({ children }) => {
    const [movements, setMovements] = useState([]);
    const [profiles, setProfiles] = useState({}); // Cache for engineer profiles
    const [loading, setLoading] = useState(true);

    // Initial data load from storage
    const { user } = useAuth();

    // Reload movements when user changes (login/logout)
    useEffect(() => {
        let subscription;

        if (user) {
            loadMovements();
            if (user.is_admin === true) {
                loadAllProfiles();
            }

            // 2. Real-time Subscription
            subscription = supabase
                .channel('movements_realtime')
                .on('postgres_changes', {
                    event: '*',
                    schema: 'public',
                    table: 'movements'
                }, (payload) => {
                    console.log('Real-time change received:', payload.eventType);
                    if (payload.eventType === 'INSERT') {
                        setMovements(prev => [payload.new, ...prev]);
                    } else if (payload.eventType === 'UPDATE') {
                        setMovements(prev => prev.map(m => m.id === payload.new.id ? payload.new : m));
                    } else if (payload.eventType === 'DELETE') {
                        setMovements(prev => prev.filter(m => m.id !== payload.old.id));
                    }
                })
                .subscribe();
        } else {
            setMovements([]);
            setLoading(false);
        }

        return () => {
            if (subscription) supabase.removeChannel(subscription);
        };
    }, [user]);

    const loadAllProfiles = async () => {
        try {
            const { data, error } = await supabase.from('profiles').select('id, number, posting_loc, email');
            if (error) throw error;
            const profileMap = {};
            data.forEach(p => {
                profileMap[p.id] = p;
            });
            setProfiles(profileMap);
        } catch (error) {
            console.error('Failed to load profiles:', error);
        }
    };

    const loadMovements = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('movements')
                .select('*, profiles(number, posting_loc, email)')
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Supabase Error details:', error);
                throw error;
            }
            setMovements(data || []);
        } catch (error) {
            console.error('Failed to load movements full error:', JSON.stringify(error, null, 2));
        } finally {
            setLoading(false);
        }
    };

    const addMovement = async (newMovement, userId, userName) => {
        try {
            const { data, error } = await supabase
                .from('movements')
                .insert({
                    engineer_id: userId,
                    engineer_name: userName,
                    customer_name: newMovement.customerName,
                    person_met_name: newMovement.personMetName,
                    person_met_phone: newMovement.personMetPhone,
                    visit_date: newMovement.visitDate,
                    follow_up_date: newMovement.followUpDate,
                    discussion_points: newMovement.discussionPoints,
                    action_plans: newMovement.actionPlans,
                    pssr_required: newMovement.pssrRequired || false,
                    status: newMovement.status || 'Pending'
                })
                .select()
                .single();

            if (error) throw error;
            // Optimistic update for instant feedback
            setMovements(prev => {
                if (prev.some(m => m.id === data.id)) return prev;
                return [data, ...prev];
            });
        } catch (error) {
            console.error('Add Error:', error);
            throw new Error('Failed to save movement');
        }
    };

    const updateMovement = async (updatedMovement) => {
        try {
            const { error } = await supabase
                .from('movements')
                .update({
                    customer_name: updatedMovement.customer_name,
                    person_met_name: updatedMovement.person_met_name,
                    person_met_phone: updatedMovement.person_met_phone,
                    visit_date: updatedMovement.visit_date,
                    follow_up_date: updatedMovement.follow_up_date,
                    discussion_points: updatedMovement.discussion_points,
                    action_plans: updatedMovement.action_plans,
                    admin_remark: updatedMovement.admin_remark || updatedMovement.admin_remarks,
                    pssr_required: updatedMovement.pssr_required,
                    status: updatedMovement.status
                })
                .eq('id', updatedMovement.id);

            if (error) throw error;

            setMovements(prev => prev.map(m =>
                m.id === updatedMovement.id ? updatedMovement : m
            ));
        } catch (error) {
            throw new Error('Failed to update movement');
        }
    };

    const deleteMovement = async (id) => {
        try {
            const { error } = await supabase
                .from('movements')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setMovements(prev => prev.filter(m => m.id !== id));
        } catch (error) {
            throw new Error('Failed to delete movement');
        }
    };

    return (
        <MovementContext.Provider value={{ movements, profiles, loading, addMovement, updateMovement, deleteMovement, loadMovements }}>
            {children}
        </MovementContext.Provider>
    );
};

export const useMovements = () => useContext(MovementContext);
