import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MovementContext = createContext();

export const MovementProvider = ({ children }) => {
    const [movements, setMovements] = useState([]);
    const [loading, setLoading] = useState(true);

    // Initial data load from storage
    useEffect(() => {
        loadMovements();
    }, []);

    const loadMovements = async () => {
        try {
            const stored = await AsyncStorage.getItem('@movements');
            if (stored) {
                setMovements(JSON.parse(stored));
            } else {
                // Initial mock data if storage is empty
                const mockData = [
                    {
                        id: '1',
                        date: '24/02/2026',
                        customer: 'Tata Steel',
                        person: 'Ramesh Singh',
                        status: 'Completed',
                        actionPlan: [
                            { id: 1, task: 'Follow up on quotation', completed: true }
                        ],
                        adminRemark: 'Approved, proceed with discount if needed.',
                        engineer: 'Snehangshu',
                    }
                ];
                setMovements(mockData);
                await AsyncStorage.setItem('@movements', JSON.stringify(mockData));
            }
        } catch (error) {
            console.error('Failed to load movements', error);
        } finally {
            setLoading(false);
        }
    };

    const addMovement = async (newMovement) => {
        try {
            const updated = [newMovement, ...movements];
            setMovements(updated);
            await AsyncStorage.setItem('@movements', JSON.stringify(updated));
        } catch (error) {
            throw new Error('Failed to save movement');
        }
    };

    const updateMovement = async (updatedMovement) => {
        try {
            const updated = movements.map(m =>
                m.id === updatedMovement.id ? updatedMovement : m
            );
            setMovements(updated);
            await AsyncStorage.setItem('@movements', JSON.stringify(updated));
        } catch (error) {
            throw new Error('Failed to update movement');
        }
    };

    const deleteMovement = async (id) => {
        try {
            const updated = movements.filter(m => m.id !== id);
            setMovements(updated);
            await AsyncStorage.setItem('@movements', JSON.stringify(updated));
        } catch (error) {
            throw new Error('Failed to delete movement');
        }
    };

    return (
        <MovementContext.Provider value={{ movements, loading, addMovement, updateMovement, deleteMovement }}>
            {children}
        </MovementContext.Provider>
    );
};

export const useMovements = () => useContext(MovementContext);
