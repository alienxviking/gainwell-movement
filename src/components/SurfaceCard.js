import React from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const SurfaceCard = ({ children, style }) => {
    return (
        <View style={[styles.container, style]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radiusLg,
        padding: SIZES.padding,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.light,
    },
});

export default SurfaceCard;
