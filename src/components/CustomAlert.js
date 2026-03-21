import React, { useState, useImperativeHandle, forwardRef, createRef } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, Animated } from 'react-native';
import { COLORS, SHADOWS, SIZES, SPACING } from '../constants/theme';

export const alertRef = createRef();

export const CustomAlert = () => {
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
                <View style={styles.alertBox}>
                    {title ? <Text style={styles.title}>{title}</Text> : null}
                    {message ? <Text style={styles.message}>{message}</Text> : null}
                    
                    <View style={styles.buttonContainer}>
                        {buttons.map((btn, index) => {
                            const isDestructive = btn.style === 'destructive';
                            const isCancel = btn.style === 'cancel' || btn.style === 'default' && btn.text.toLowerCase() === 'cancel';
                            
                            return (
                                <TouchableOpacity 
                                    key={index} 
                                    style={[
                                        styles.button, 
                                        isCancel ? styles.buttonCancel : styles.buttonPrimary,
                                        isDestructive && styles.buttonDestructive,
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
                                        isCancel ? styles.textCancel : styles.textPrimary,
                                        isDestructive && styles.textDestructive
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
        padding: SPACING.xl,
    },
    alertBox: {
        width: '100%',
        maxWidth: 340,
        backgroundColor: COLORS.white,
        borderRadius: 24, // Premium squircle
        padding: 24,
        ...SHADOWS.premium,
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 8,
        textAlign: 'center',
    },
    message: {
        fontSize: 15,
        color: COLORS.textSecondary,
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
        backgroundColor: COLORS.primary, // Deep Indigo (#0F172A)
    },
    buttonCancel: {
        backgroundColor: COLORS.inputBackground, // Soft Gray
    },
    buttonDestructive: {
        backgroundColor: '#DC2626', // Clean vibrant Red
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '700',
    },
    textPrimary: {
        color: COLORS.white,
    },
    textCancel: {
        color: COLORS.textSecondary,
    },
    textDestructive: {
        color: COLORS.white,
    },
});
