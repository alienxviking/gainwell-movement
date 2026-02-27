import React from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { BlurView } from 'expo-blur';

const GlassCard = ({ children, style, intensity = 60, tint = 'light' }) => {
    return (
        <View style={[styles.container, style]}>
            <BlurView intensity={intensity} tint={tint} style={styles.blur}>
                {children}
            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: SIZES.radiusLg,
        overflow: 'hidden',
        backgroundColor: COLORS.glass,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        ...SHADOWS.medium,
    },
    blur: {
        padding: SIZES.padding,
        width: '100%',
    },
});

export default GlassCard;
