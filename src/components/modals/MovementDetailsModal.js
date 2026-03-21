import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../../constants/theme';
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
    if (!selectedMovement) return null;

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, { maxHeight: '90%' }]}>
                    <View style={styles.detailsHeader}>
                        <Text style={styles.modalTitle}>Movement Details</Text>
                        <TouchableOpacity onPress={onClose}>
                            <CheckCircle2 size={24} color={COLORS.primary} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.detailsScroll}>
                        <View style={styles.detailSection}>
                            <Text style={styles.detailLabel}>Customer</Text>
                            <Text style={styles.detailValue}>{selectedMovement?.customer_name}</Text>
                        </View>

                        <View style={styles.detailRow}>
                            <View style={styles.detailSectionHalf}>
                                <Text style={styles.detailLabel}>Date</Text>
                                <Text style={styles.detailValue}>{selectedMovement?.visit_date}</Text>
                            </View>
                            <View style={styles.detailSectionHalf}>
                                <Text style={styles.detailLabel}>Engineer</Text>
                                <Text style={styles.detailValue}>{selectedMovement?.engineer_name}</Text>
                            </View>
                        </View>

                        <View style={styles.detailSection}>
                            <Text style={styles.detailLabel}>Person Met</Text>
                            <Text style={styles.detailValue}>{selectedMovement?.person_met_name}</Text>
                            {selectedMovement?.person_met_phone && (
                                <Text style={styles.detailValueSub}>{selectedMovement.person_met_phone}</Text>
                            )}
                        </View>

                        <View style={styles.detailSection}>
                            <Text style={styles.detailLabel}>Discussion Points</Text>
                            {selectedMovement?.discussion_points?.map((point, idx) => (
                                <View key={idx} style={styles.bulletRow}>
                                    <View style={styles.bullet} />
                                    <Text style={styles.bulletText}>{point}</Text>
                                </View>
                            )) || <Text style={styles.emptyDetailText}>No points recorded</Text>}
                        </View>

                        <View style={styles.detailSection}>
                            <Text style={styles.detailLabel}>Action Plan (Tap to Toggle)</Text>
                            {selectedMovement?.action_plans?.map((item) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={styles.actionItemMini}
                                    onPress={() => onToggleAction(item.id)}
                                >
                                    <CheckSquare
                                        size={18}
                                        color={item.completed ? COLORS.success : COLORS.border}
                                        strokeWidth={item.completed ? 3 : 2}
                                    />
                                    <Text style={[styles.actionTextMini, item.completed && styles.actionTextCompleted]}>
                                        {item.task}
                                    </Text>
                                </TouchableOpacity>
                            )) || <Text style={styles.emptyDetailText}>No action plan recorded</Text>}
                        </View>

                        {(selectedMovement?.admin_remark || selectedMovement?.admin_remarks) ? (
                            <View style={[styles.detailSection, styles.remarkSection]}>
                                <Text style={styles.detailLabel}>Admin Remark</Text>
                                <Text style={styles.remarkTextLarge}>{selectedMovement.admin_remark || selectedMovement.admin_remarks}</Text>
                            </View>
                        ) : null}
                    </ScrollView>

                    {isAdmin && (
                        <View style={styles.adminActionsRow}>
                            <TouchableOpacity
                                style={[styles.addRemarkBtnLarge, { flex: 2 }]}
                                onPress={() => {
                                    onClose();
                                    onOpenRemark(selectedMovement);
                                }}
                            >
                                <MessageCircle size={20} color={COLORS.white} />
                                <Text style={styles.addRemarkBtnText}>Edit Remark</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.deleteBtn}
                                onPress={onDelete}
                            >
                                <Trash2 size={20} color={COLORS.error} />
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
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radiusLg,
        padding: SIZES.padding,
    },
    detailsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingBottom: 15,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.text,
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
        fontSize: 13,
        color: COLORS.textSecondary,
        fontWeight: '600',
        marginBottom: 6,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    detailValue: {
        fontSize: 16,
        color: COLORS.text,
        fontWeight: '500',
    },
    detailValueSub: {
        fontSize: 14,
        color: COLORS.primary,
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
        backgroundColor: COLORS.primary,
        marginTop: 8,
        marginRight: 10,
    },
    bulletText: {
        flex: 1,
        fontSize: 15,
        color: COLORS.text,
        lineHeight: 22,
    },
    emptyDetailText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontStyle: 'italic',
    },
    actionItemMini: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        gap: 12,
    },
    actionTextMini: {
        flex: 1,
        fontSize: 15,
        color: COLORS.text,
    },
    actionTextCompleted: {
        textDecorationLine: 'line-through',
        color: COLORS.textSecondary,
    },
    remarkSection: {
        backgroundColor: '#F1F5F9',
        padding: 15,
        borderRadius: SIZES.radiusSm,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
    },
    remarkTextLarge: {
        fontSize: 15,
        color: COLORS.primary,
        fontWeight: '500',
        lineHeight: 22,
    },
    adminActionsRow: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 12,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    addRemarkBtnLarge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.primary,
        padding: 12,
        borderRadius: SIZES.radiusSm,
        gap: 8,
    },
    addRemarkBtnText: {
        color: COLORS.white,
        fontWeight: '700',
        fontSize: 15,
    },
    deleteBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FEE2E2',
        padding: 12,
        borderRadius: SIZES.radiusSm,
        width: 50,
    },
});

export default MovementDetailsModal;
