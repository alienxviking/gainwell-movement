import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FileText, MessageCircle, User as UserIcon, Clock } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';

const MovementCard = ({ item, isAdmin, onOpenDetails, onOpenRemark }) => {
    const { colors, spacing, shadows, sizes, isDark } = useTheme();

    return (
        <View style={[styles.recordCard, { 
            backgroundColor: colors.surface,
            borderRadius: sizes.radius,
            padding: 20,
            marginBottom: spacing.lg,
            ...shadows.light
        }]}>
            <View style={styles.cardHeader}>
                <View style={styles.headerRow}>
                    <Text style={[styles.recordDate, { color: isDark ? colors.textSecondary : '#A1A1AA' }]}>{item.visit_date}</Text>
                    
                    <View style={[styles.badge, { backgroundColor: colors.inputBackground }]}>
                        <Text style={[styles.badgeText, { color: colors.text }]}>
                            {(item.action_plans || []).filter(a => a.completed).length}/{(item.action_plans || []).length} Done
                        </Text>
                    </View>
                    
                    <View style={[
                        styles.statusBadge, 
                        item.status === 'Completed' ? { backgroundColor: isDark ? 'rgba(52, 211, 153, 0.2)' : '#D1FAE5' } : { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.2)' : '#FEF3C7' }
                    ]}>
                        <Text style={[styles.statusText, { color: item.status === 'Completed' ? colors.success : colors.warning }]}>{item.status}</Text>
                    </View>
                    
                    {item.pssr_required && (
                        <View style={[styles.pssrBadge, { backgroundColor: isDark ? 'rgba(248, 113, 113, 0.2)' : '#FEE2E2' }]}>
                            <Text style={[styles.pssrBadgeText, { color: colors.error }]}>PSSR</Text>
                        </View>
                    )}
                </View>
                
                <Text style={[styles.customerName, { color: colors.text }]}>{item.customer_name}</Text>
            </View>

            <View style={styles.cardContent}>
                <View style={styles.infoRow}>
                    <UserIcon size={14} color={colors.textSecondary} />
                    <Text style={[styles.infoText, { color: colors.textSecondary }]}>{item.person_met_name}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Clock size={14} color={colors.textSecondary} />
                    <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                        Plan: {Array.isArray(item.action_plans)
                            ? (item.action_plans[0]?.task || 'No tasks')
                            : item.action_plans}
                    </Text>
                </View>

                {isAdmin && (
                    <View style={[styles.engineerSection, { backgroundColor: colors.inputBackground, borderRadius: sizes.radiusSm }]}>
                        <UserIcon size={14} color={colors.primary} />
                        <Text style={[styles.engineerNameLabel, { color: colors.primary }]}>Visited by: {item.engineer_name}</Text>
                    </View>
                )}

                {(item.admin_remark || item.admin_remarks) ? (
                    <View style={[styles.remarkContainer, { backgroundColor: colors.inputBackground, borderRadius: sizes.radiusSm }]}>
                        <MessageCircle size={14} color={colors.primary} />
                        <Text style={[styles.remarkText, { color: colors.primary }]}>Admin: {item.admin_remark || item.admin_remarks}</Text>
                    </View>
                ) : null}
            </View>

            <View style={[styles.cardActions, { borderTopColor: colors.inputBackground, paddingTop: spacing.md }]}>
                <TouchableOpacity
                    style={[styles.detailsBtn, { backgroundColor: colors.inputBackground, borderRadius: sizes.radiusLg }]}
                    onPress={() => onOpenDetails(item)}
                    activeOpacity={0.7}
                >
                    <FileText size={16} color={colors.primary} />
                    <Text style={[styles.detailsBtnText, { color: colors.primary }]}>Details</Text>
                </TouchableOpacity>

                {isAdmin ? (
                    <TouchableOpacity style={[styles.remarkBtn, { backgroundColor: colors.primary, borderRadius: sizes.radiusLg }]} onPress={() => onOpenRemark(item)} activeOpacity={0.7}>
                        <MessageCircle size={16} color={colors.white} />
                        <Text style={[styles.remarkBtnText, { color: colors.white }]}>Remark</Text>
                    </TouchableOpacity>
                ) : null}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    recordCard: {
    },
    cardHeader: {
        alignItems: 'flex-start',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 10,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 100, // Pill shape
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '700',
    },
    customerName: {
        fontSize: 20,
        fontWeight: '900', // Ultra bold
        letterSpacing: -0.5,
    },
    recordDate: {
        fontSize: 14,
        fontWeight: '600',
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 100, // Pill
    },
    statusCompleted: {
    },
    statusPending: {
    },
    statusText: {
        fontSize: 12,
        fontWeight: '800',
    },
    pssrBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 100, // Pill
    },
    pssrBadgeText: {
        fontSize: 11,
        fontWeight: '800',
    },
    cardContent: {
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 6,
    },
    infoText: {
        fontSize: 14,
        fontWeight: '500',
    },
    remarkContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        marginTop: 12,
        padding: 12,
    },
    remarkText: {
        fontSize: 13,
        fontWeight: '600',
        marginLeft: 8,
        flexShrink: 1,
    },
    engineerSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginTop: 12,
    },
    engineerNameLabel: {
        fontSize: 13,
        fontWeight: '700',
        marginLeft: 8,
    },
    cardActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
    },
    detailsBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        gap: 6,
    },
    detailsBtnText: {
        fontSize: 14,
        fontWeight: '700',
    },
    remarkBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        gap: 6,
    },
    remarkBtnText: {
        fontSize: 14,
        fontWeight: '700',
    },
});

export default MovementCard;
