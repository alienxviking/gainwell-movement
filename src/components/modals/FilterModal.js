import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

const FilterModal = ({
    visible,
    onClose,
    filterYear,
    setFilterYear,
    filterMonth,
    setFilterMonth,
    YEARS,
    MONTHS
}) => {
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={styles.modalOverlay}
                activeOpacity={1}
                onPress={onClose}
            >
                <View style={[styles.filterModalContent, { backgroundColor: colors.surface, padding: spacing.lg }]}>
                    <Text style={[styles.modalTitle, { color: colors.text }]}>Select Period</Text>

                    <Text style={[styles.filterLabel, { color: colors.textSecondary }]}>Year</Text>
                    <View style={styles.pickerRow}>
                        {YEARS.map(y => (
                            <TouchableOpacity
                                key={y}
                                style={[
                                    styles.pickerItem, 
                                    { borderColor: colors.border, backgroundColor: colors.surface },
                                    filterYear === y && { backgroundColor: colors.primary, borderColor: colors.primary }
                                ]}
                                onPress={() => setFilterYear(y)}
                            >
                                <Text style={[
                                    styles.pickerText, 
                                    { color: colors.textSecondary },
                                    filterYear === y && { color: colors.white }
                                ]}>{y}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={[styles.filterLabel, { color: colors.textSecondary }]}>Month</Text>
                    <ScrollView style={styles.monthScroll} showsVerticalScrollIndicator={false}>
                        <View style={styles.monthGrid}>
                            {MONTHS.map(m => (
                                <TouchableOpacity
                                    key={m}
                                    style={[
                                        styles.monthItem, 
                                        { borderColor: colors.border, backgroundColor: colors.surface },
                                        filterMonth === m && { backgroundColor: colors.primary, borderColor: colors.primary }
                                    ]}
                                    onPress={() => {
                                        setFilterMonth(m);
                                        onClose();
                                    }}
                                >
                                    <Text style={[
                                        styles.monthText, 
                                        { color: colors.textSecondary },
                                        filterMonth === m && { color: colors.white, fontWeight: '600' }
                                    ]}>{m}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>
 
                    <TouchableOpacity
                        style={[styles.applyBtn, { backgroundColor: colors.primary }]}
                        onPress={onClose}
                    >
                        <Text style={[styles.applyBtnText, { color: colors.white }]}>Apply Filter</Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    filterModalContent: {
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        maxHeight: '80%',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 20,
    },
    filterLabel: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 10,
        textTransform: 'uppercase',
    },
    pickerRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 25,
    },
    pickerItem: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 100, // Perfect pill
        borderWidth: 1,
    },
    pickerItemActive: {
    },
    pickerText: {
        fontWeight: '600',
    },
    pickerTextActive: {
    },
    monthScroll: {
        maxHeight: 250,
        marginBottom: 20,
    },
    monthGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 10,
    },
    monthItem: {
        width: '30%',
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 100, // Perfect pill
        borderWidth: 1,
    },
    monthItemActive: {
    },
    monthText: {
        fontWeight: '500',
        fontSize: 13,
    },
    monthTextActive: {
        fontWeight: '600',
    },
    applyBtn: {
        paddingVertical: 15,
        borderRadius: 100, // Perfect pill
        alignItems: 'center',
    },
    applyBtnText: {
        fontSize: 16,
        fontWeight: '700',
    },
});

export default FilterModal;
