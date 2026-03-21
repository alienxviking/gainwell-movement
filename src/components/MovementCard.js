import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FileText, MessageCircle, User as UserIcon, Clock } from 'lucide-react-native';
import { COLORS, SIZES, SHADOWS, SPACING } from '../constants/theme';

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
                    activeOpacity={0.7}
                >
                    <FileText size={16} color={COLORS.primary} />
                    <Text style={styles.detailsBtnText}>Details</Text>
                </TouchableOpacity>

                {isAdmin ? (
                    <TouchableOpacity style={styles.remarkBtn} onPress={() => onOpenRemark(item)} activeOpacity={0.7}>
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
        padding: 20,
        marginBottom: SPACING.lg,
        ...SHADOWS.light,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.md,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    badge: {
        backgroundColor: '#F4F4F5',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 100, // Pill shape
        marginLeft: 10,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#18181B',
    },
    customerName: {
        fontSize: 20,
        fontWeight: '900', // Ultra bold
        color: '#18181B', // Dark contrast ink
        letterSpacing: -0.5,
    },
    recordDate: {
        fontSize: 14,
        color: '#A1A1AA',
        fontWeight: '600',
    },
    statusBadge: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 100, // Pill
    },
    statusCompleted: {
        backgroundColor: '#D1FAE5', // Soft Green
    },
    statusPending: {
        backgroundColor: '#FEF3C7', // Soft yellow
    },
    statusText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#18181B', // Dark ink
    },
    pssrBadge: {
        position: 'absolute',
        top: 38,
        right: 0,
        backgroundColor: '#FEE2E2', // Soft Red
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 100, // Pill
    },
    pssrBadgeText: {
        fontSize: 11,
        fontWeight: '800',
        color: '#9F1239', // Premium Red
    },
    cardContent: {
        marginBottom: SPACING.md,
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
        fontWeight: '500',
    },
    remarkContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        marginTop: 12,
        backgroundColor: COLORS.inputBackground,
        padding: 12,
        borderRadius: SIZES.radiusSm,
    },
    remarkText: {
        fontSize: 13,
        color: COLORS.primary,
        fontWeight: '600',
        marginLeft: 8,
        flexShrink: 1,
    },
    engineerSection: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.inputBackground,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: SIZES.radiusSm,
        marginTop: 12,
    },
    engineerNameLabel: {
        fontSize: 13,
        color: COLORS.primary,
        fontWeight: '700',
        marginLeft: 8,
    },
    cardActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: COLORS.inputBackground,
        paddingTop: SPACING.md,
    },
    detailsBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.inputBackground,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: SIZES.radiusLg,
        gap: 6,
    },
    detailsBtnText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary,
    },
    remarkBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: SIZES.radiusLg,
        gap: 6,
    },
    remarkBtnText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.white,
    },
});

export default MovementCard;
