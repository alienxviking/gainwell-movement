import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FileText, MessageCircle, User as UserIcon, Clock } from 'lucide-react-native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const MovementCard = ({ item, isAdmin, onOpenDetails, onOpenRemark }) => {
    return (
        <View style={styles.recordCard}>
            <View style={styles.cardHeader}>
                <View>
                    <View style={styles.headerRow}>
                        <Text style={styles.recordDate}>{item.visit_date}</Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>
                                {(item.action_plans || []).filter(a => a.completed).length}/{(item.action_plans || []).length} Done
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.customerName}>{item.customer_name}</Text>
                </View>
                <View style={[styles.statusBadge, item.status === 'Completed' ? styles.statusCompleted : styles.statusPending]}>
                    <Text style={styles.statusText}>{item.status}</Text>
                </View>
                {item.pssr_required && (
                    <View style={styles.pssrBadge}>
                        <Text style={styles.pssrBadgeText}>PSSR</Text>
                    </View>
                )}
            </View>

            <View style={styles.cardContent}>
                <View style={styles.infoRow}>
                    <UserIcon size={14} color={COLORS.textSecondary} />
                    <Text style={styles.infoText}>{item.person_met_name}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Clock size={14} color={COLORS.textSecondary} />
                    <Text style={styles.infoText}>
                        Plan: {Array.isArray(item.action_plans)
                            ? (item.action_plans[0]?.task || 'No tasks')
                            : item.action_plans}
                    </Text>
                </View>

                {isAdmin && (
                    <View style={styles.engineerSection}>
                        <UserIcon size={14} color={COLORS.primary} />
                        <Text style={styles.engineerNameLabel}>Visited by: {item.engineer_name}</Text>
                    </View>
                )}

                {(item.admin_remark || item.admin_remarks) ? (
                    <View style={styles.remarkContainer}>
                        <MessageCircle size={14} color={COLORS.primary} />
                        <Text style={styles.remarkText}>Admin: {item.admin_remark || item.admin_remarks}</Text>
                    </View>
                ) : null}
            </View>

            <View style={styles.cardActions}>
                <TouchableOpacity
                    style={styles.detailsBtn}
                    onPress={() => onOpenDetails(item)}
                >
                    <FileText size={16} color={COLORS.primary} />
                    <Text style={styles.detailsBtnText}>View Details</Text>
                </TouchableOpacity>

                {isAdmin ? (
                    <TouchableOpacity style={styles.remarkBtn} onPress={() => onOpenRemark(item)}>
                        <MessageCircle size={16} color={COLORS.white} />
                        <Text style={styles.remarkBtnText}>Remark</Text>
                    </TouchableOpacity>
                ) : null}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    recordCard: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: 16,
        marginBottom: 16,
        ...SHADOWS.light,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    badge: {
        backgroundColor: COLORS.glassDark,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginLeft: 8,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.primary,
    },
    customerName: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
    },
    recordDate: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusCompleted: {
        backgroundColor: COLORS.statusCompletedBg,
    },
    statusPending: {
        backgroundColor: COLORS.statusPendingBg,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.statusText,
    },
    pssrBadge: {
        position: 'absolute',
        top: 35,
        right: 0,
        backgroundColor: '#FEE2E2',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    pssrBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#991B1B',
    },
    cardContent: {
        marginBottom: 15,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 6,
    },
    infoText: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    remarkContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        marginTop: 10,
        backgroundColor: '#F1F5F9',
        padding: 10,
        borderRadius: 8,
    },
    remarkText: {
        fontSize: 13,
        color: COLORS.primary,
        fontWeight: '600',
        marginLeft: 8,
        fontStyle: 'italic',
        flexShrink: 1,
    },
    engineerSection: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        marginTop: 10,
        borderLeftWidth: 3,
        borderLeftColor: COLORS.primary,
    },
    engineerNameLabel: {
        fontSize: 13,
        color: COLORS.text,
        fontWeight: '700',
        marginLeft: 8,
    },
    cardActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        paddingTop: 12,
    },
    detailsBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    detailsBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.primary,
    },
    remarkBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        gap: 6,
    },
    remarkBtnText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.white,
    },
});

export default MovementCard;
