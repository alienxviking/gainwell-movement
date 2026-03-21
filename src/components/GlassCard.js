import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { BlurView } from 'expo-blur';

const GlassCard = ({ children, style, intensity = 60, tint = 'light' }) => {
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
    return (
        <View style={[
            styles.container, 
            { 
                backgroundColor: colors.glass || 'rgba(255, 255, 255, 0.2)',
                borderRadius: sizes.radiusLg,
                ...shadows.medium
            },
            style
        ]}>
            <BlurView intensity={intensity} tint={isDark ? 'dark' : tint} style={[styles.blur, { padding: spacing.md }]}>
                {children}
            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },
    blur: {
        width: '100%',
    },
});

export default GlassCard;
