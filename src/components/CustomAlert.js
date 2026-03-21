import React, { useState, useImperativeHandle, forwardRef, createRef } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export const alertRef = createRef();

export const CustomAlert = () => {
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
    const [visible, setVisible] = useState(false);
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [buttons, setButtons] = useState([]);

    const show = (t, m, b) => {
        setTitle(t);
        setMessage(m);
        // Default to a simple OK button if no actions were mapped
        setButtons(b || [{ text: 'OK', onPress: () => {} }]);
        setVisible(true);
    };

    const hide = () => {
        setVisible(false);
    };

    useImperativeHandle(alertRef, () => ({
        show,
        hide
    }));

    if (!visible) return null;

    return (
        <Modal transparent animationType="fade" visible={visible}>
            <View style={styles.overlay}>
                <View style={[styles.alertBox, { backgroundColor: colors.surface, ...shadows.premium }]}>
                    {title ? <Text style={[styles.title, { color: colors.text }]}>{title}</Text> : null}
                    {message ? <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text> : null}
                    
                    <View style={styles.buttonContainer}>
                        {buttons.map((btn, index) => {
                            const isDestructive = btn.style === 'destructive';
                            const isCancel = btn.style === 'cancel' || btn.style === 'default' && btn.text.toLowerCase() === 'cancel';
                            
                            return (
                                <TouchableOpacity 
                                    key={index} 
                                    style={[
                                        styles.button, 
                                        isCancel ? { backgroundColor: colors.inputBackground } : { backgroundColor: colors.primary },
                                        isDestructive && { backgroundColor: '#DC2626' },
                                        buttons.length > 1 && { flex: 1 } // Stretch evenly if side by side
                                    ]}
                                    onPress={() => {
                                        hide(); // Always close dialog when a button is pressed
                                        if (btn.onPress) btn.onPress();
                                    }}
                                    activeOpacity={0.7}
                                >
                                    <Text style={[
                                        styles.buttonText,
                                        isCancel ? { color: colors.textSecondary } : { color: colors.white },
                                        isDestructive && { color: colors.white }
                                    ]}>
                                        {btn.text || 'OK'}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default {
    alert: (title, message, buttons) => {
        alertRef.current?.show(title, message, buttons);
    }
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    alertBox: {
        width: '100%',
        maxWidth: 340,
        borderRadius: 24, // Premium squircle
        padding: 24,
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 8,
        textAlign: 'center',
    },
    message: {
        fontSize: 15,
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 22,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 12,
        justifyContent: 'center',
    },
    button: {
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 100, // Perfect Pill
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 100,
    },
    buttonPrimary: {
    },
    buttonCancel: {
    },
    buttonDestructive: {
        backgroundColor: '#DC2626', // Clean vibrant Red
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '700',
    },
    textPrimary: {
    },
    textCancel: {
    },
    textDestructive: {
    },
});
