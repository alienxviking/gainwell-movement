import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../../constants/theme';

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
                <View style={styles.filterModalContent}>
                    <Text style={styles.modalTitle}>Select Period</Text>

                    <Text style={styles.filterLabel}>Year</Text>
                    <View style={styles.pickerRow}>
                        {YEARS.map(y => (
                            <TouchableOpacity
                                key={y}
                                style={[styles.pickerItem, filterYear === y && styles.pickerItemActive]}
                                onPress={() => setFilterYear(y)}
                            >
                                <Text style={[styles.pickerText, filterYear === y && styles.pickerTextActive]}>{y}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.filterLabel}>Month</Text>
                    <ScrollView style={styles.monthScroll} showsVerticalScrollIndicator={false}>
                        <View style={styles.monthGrid}>
                            {MONTHS.map(m => (
                                <TouchableOpacity
                                    key={m}
                                    style={[styles.monthItem, filterMonth === m && styles.monthItemActive]}
                                    onPress={() => {
                                        setFilterMonth(m);
                                        onClose();
                                    }}
                                >
                                    <Text style={[styles.monthText, filterMonth === m && styles.monthTextActive]}>{m}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>

                    <TouchableOpacity
                        style={styles.applyBtn}
                        onPress={onClose}
                    >
                        <Text style={styles.applyBtnText}>Apply Filter</Text>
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
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        padding: SIZES.padding,
        maxHeight: '80%',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 20,
    },
    filterLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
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
        borderColor: COLORS.border,
        backgroundColor: COLORS.white,
    },
    pickerItemActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    pickerText: {
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    pickerTextActive: {
        color: COLORS.white,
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
        borderColor: COLORS.border,
        backgroundColor: COLORS.white,
    },
    monthItemActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    monthText: {
        color: COLORS.textSecondary,
        fontWeight: '500',
        fontSize: 13,
    },
    monthTextActive: {
        color: COLORS.white,
        fontWeight: '600',
    },
    applyBtn: {
        backgroundColor: COLORS.primary,
        paddingVertical: 15,
        borderRadius: 100, // Perfect pill
        alignItems: 'center',
    },
    applyBtnText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '700',
    },
});

export default FilterModal;
