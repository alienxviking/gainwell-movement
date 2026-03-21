import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { CheckCircle2, CheckSquare, MessageCircle, Trash2 } from 'lucide-react-native';

const MovementDetailsModal = ({
    visible,
    onClose,
    selectedMovement,
    isAdmin,
    onToggleAction,
    onDelete,
    onOpenRemark
}) => {
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
    if (!selectedMovement) return null;

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, { backgroundColor: colors.surface, borderRadius: sizes.radiusLg, padding: spacing.lg, maxHeight: '90%' }]}>
                    <View style={styles.detailsHeader}>
                        <Text style={[styles.modalTitle, { color: colors.text }]}>Movement Details</Text>
                        <TouchableOpacity onPress={onClose}>
                            <CheckCircle2 size={24} color={colors.primary} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.detailsScroll}>
                        <View style={styles.detailSection}>
                            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Customer</Text>
                            <Text style={[styles.detailValue, { color: colors.text }]}>{selectedMovement?.customer_name}</Text>
                        </View>

                        <View style={styles.detailRow}>
                            <View style={styles.detailSectionHalf}>
                                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Date</Text>
                                <Text style={[styles.detailValue, { color: colors.text }]}>{selectedMovement?.visit_date}</Text>
                            </View>
                            <View style={styles.detailSectionHalf}>
                                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Engineer</Text>
                                <Text style={[styles.detailValue, { color: colors.text }]}>{selectedMovement?.engineer_name}</Text>
                            </View>
                        </View>

                        <View style={styles.detailSection}>
                            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Person Met</Text>
                            <Text style={[styles.detailValue, { color: colors.text }]}>{selectedMovement?.person_met_name}</Text>
                            {selectedMovement?.person_met_phone && (
                                <Text style={[styles.detailValueSub, { color: colors.primary }]}>{selectedMovement.person_met_phone}</Text>
                            )}
                        </View>

                        <View style={styles.detailSection}>
                            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Discussion Points</Text>
                            {selectedMovement?.discussion_points?.map((point, idx) => (
                                <View key={idx} style={styles.bulletRow}>
                                    <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                                    <Text style={[styles.bulletText, { color: colors.text }]}>{point}</Text>
                                </View>
                            )) || <Text style={[styles.emptyDetailText, { color: colors.textSecondary }]}>No points recorded</Text>}
                        </View>

                        <View style={styles.detailSection}>
                            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Action Plan (Tap to Toggle)</Text>
                            {selectedMovement?.action_plans?.map((item) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={[styles.actionItemMini, { borderBottomColor: colors.border }]}
                                    onPress={() => onToggleAction(item.id)}
                                >
                                    <CheckSquare
                                        size={18}
                                        color={item.completed ? colors.success : colors.border}
                                        strokeWidth={item.completed ? 3 : 2}
                                    />
                                    <Text style={[
                                        styles.actionTextMini, 
                                        { color: colors.text },
                                        item.completed && { textDecorationLine: 'line-through', color: colors.textSecondary }
                                    ]}>
                                        {item.task}
                                    </Text>
                                </TouchableOpacity>
                            )) || <Text style={[styles.emptyDetailText, { color: colors.textSecondary }]}>No action plan recorded</Text>}
                        </View>

                        {(selectedMovement?.admin_remark || selectedMovement?.admin_remarks) ? (
                            <View style={[
                                styles.detailSection, 
                                styles.remarkSection, 
                                { 
                                    backgroundColor: isDark ? colors.inputBackground : '#F1F5F9',
                                    borderLeftColor: colors.primary
                                }
                            ]}>
                                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Admin Remark</Text>
                                <Text style={[styles.remarkTextLarge, { color: colors.primary }]}>{selectedMovement.admin_remark || selectedMovement.admin_remarks}</Text>
                            </View>
                        ) : null}
                    </ScrollView>

                    {isAdmin && (
                        <View style={[styles.adminActionsRow, { borderTopColor: colors.border }]}>
                            <TouchableOpacity
                                style={[styles.addRemarkBtnLarge, { flex: 2, backgroundColor: colors.primary }]}
                                onPress={() => {
                                    onClose();
                                    onOpenRemark(selectedMovement);
                                }}
                            >
                                <MessageCircle size={20} color={colors.white} />
                                <Text style={[styles.addRemarkBtnText, { color: colors.white }]}>Edit Remark</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.deleteBtn, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : '#FEE2E2' }]}
                                onPress={onDelete}
                            >
                                <Trash2 size={20} color={colors.error} />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        borderRadius: 24,
    },
    detailsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    detailsScroll: {
        marginTop: 5,
    },
    detailSection: {
        marginBottom: 20,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    detailSectionHalf: {
        flex: 1,
    },
    detailLabel: {
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    detailValue: {
        fontSize: 16,
        fontWeight: '600',
    },
    detailValueSub: {
        fontSize: 14,
        fontWeight: '500',
        marginTop: 4,
    },
    bulletRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginTop: 8,
        marginRight: 10,
    },
    bulletText: {
        flex: 1,
        fontSize: 15,
        lineHeight: 22,
        fontWeight: '500',
    },
    emptyDetailText: {
        fontSize: 14,
        fontStyle: 'italic',
    },
    actionItemMini: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        gap: 12,
    },
    actionTextMini: {
        flex: 1,
        fontSize: 15,
        fontWeight: '500',
    },
    actionTextCompleted: {
        textDecorationLine: 'line-through',
    },
    remarkSection: {
        padding: 15,
        borderRadius: 12,
        borderLeftWidth: 4,
    },
    remarkTextLarge: {
        fontSize: 15,
        fontWeight: '500',
        lineHeight: 22,
    },
    adminActionsRow: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 12,
        paddingTop: 15,
        borderTopWidth: 1,
        alignItems: 'center',
    },
    addRemarkBtnLarge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
        borderRadius: 100,
        gap: 8,
    },
    addRemarkBtnText: {
        fontWeight: '700',
        fontSize: 15,
    },
    deleteBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: 50,
        height: 50,
        borderRadius: 25,
    },
});

export default MovementDetailsModal;
