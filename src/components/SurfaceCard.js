import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const SurfaceCard = ({ children, style }) => {
    const { colors, spacing, shadows, sizes } = useTheme();
    return (
        <View style={[
            styles.container, 
            { 
                backgroundColor: colors.surface, 
                borderColor: colors.border,
                borderRadius: sizes.radiusLg,
                padding: spacing.md,
                ...shadows.light
            },
            style
        ]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
    },
});

export default SurfaceCard;
