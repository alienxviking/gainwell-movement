import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    FlatList,
    TouchableOpacity,
    TextInput,
    Modal,
    Alert,
    ScrollView
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import {
    Plus,
    Search,
    Filter,
    FileText,
    Download,
    User as UserIcon,
    MessageCircle,
    Clock,
    CheckCircle2,
    CheckSquare,
    Trash2
} from 'lucide-react-native';
import { exportToExcel } from '../utils/exportUtils';
import { useMovements } from '../context/MovementContext';

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const YEARS = ['2024', '2025', '2026'];

const DashboardPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { user, isAdmin } = useAuth();
    const currentMonth = MONTHS[new Date().getMonth()];
    const currentYear = new Date().getFullYear().toString();

    const [filterMonth, setFilterMonth] = useState(currentMonth);
    const [filterYear, setFilterYear] = useState(currentYear);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterModalVisible, setFilterModalVisible] = useState(false);

    const { movements, profiles, loading, loadMovements, updateMovement, deleteMovement } = useMovements();

    // Helper to filter data (Robust version with Data Isolation)
    const getFilteredData = () => {
        return movements.filter(m => {
            // 1. Search filter
            const matchesSearch = (m.customer_name || '').toLowerCase().includes(searchQuery.toLowerCase());

            // 2. Month/Year filter
            const monthIdx = MONTHS.indexOf(filterMonth) + 1;
            const yearStr = filterYear;

            // Supabase date is YYYY-MM-DD
            if (!m.visit_date) return false;
            const dateParts = m.visit_date.split('-'); // [YYYY, MM, DD]
            const matchesMonth = parseInt(dateParts[1]) === monthIdx;
            const matchesYear = dateParts[0] === yearStr;

            return matchesSearch && matchesMonth && matchesYear;
        });
    };

    const filteredMovements = getFilteredData();

    const [remarkModalVisible, setRemarkModalVisible] = useState(false);
    const [detailsModalVisible, setDetailsModalVisible] = useState(false);
    const [selectedMovement, setSelectedMovement] = useState(null);
    const [remarkText, setRemarkText] = useState('');

    const openDetailsModal = (item) => {
        setSelectedMovement(item);
        setDetailsModalVisible(true);
    };

    const openRemarkModal = (item) => {
        setSelectedMovement(item);
        setRemarkText(item.admin_remark || item.admin_remarks || '');
        setRemarkModalVisible(true);
    };

    const saveRemark = async () => {
        try {
            const updated = { ...selectedMovement, admin_remark: remarkText };
            await updateMovement(updated);
            setSelectedMovement(updated); // Keep local state in sync
            setRemarkModalVisible(false);
            Alert.alert('Success', 'Remark updated.');
        } catch (error) {
            Alert.alert('Error', 'Failed to update remark');
        }
    };

    const toggleActionProgress = async (itemId) => {
        if (!selectedMovement) return;

        try {
            const updatedActionPlan = selectedMovement.action_plans.map(item =>
                item.id === itemId ? { ...item, completed: !item.completed } : item
            );

            // Check if all items are now completed
            const allDone = updatedActionPlan.every(item => item.completed);
            const newStatus = allDone ? 'Completed' : 'Pending';

            const updatedMovement = {
                ...selectedMovement,
                action_plans: updatedActionPlan,
                status: newStatus
            };

            await updateMovement(updatedMovement);
            setSelectedMovement(updatedMovement);
        } catch (error) {
            Alert.alert('Error', 'Failed to update progress');
        }
    };

    const handleDeleteMovement = async () => {
        Alert.alert(
            'Delete Record',
            'Are you sure you want to permanently delete this movement record?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteMovement(selectedMovement.id);
                            setDetailsModalVisible(false);
                            Alert.alert('Deleted', 'Record has been removed.');
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete record');
                        }
                    }
                }
            ]
        );
    };

    const renderMovementItem = ({ item }) => (
        <View style={styles.recordCard}>
            <View style={styles.cardHeader}>
                <View>
                    <View style={styles.cardHeader}>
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
                    onPress={() => openDetailsModal(item)}
                >
                    <FileText size={16} color={COLORS.primary} />
                    <Text style={styles.detailsBtnText}>View Details</Text>
                </TouchableOpacity>

                {isAdmin ? (
                    <TouchableOpacity style={styles.remarkBtn} onPress={() => openRemarkModal(item)}>
                        <MessageCircle size={16} color={COLORS.white} />
                        <Text style={styles.remarkBtnText}>Remark</Text>
                    </TouchableOpacity>
                ) : null}
            </View>
        </View>
    );

    if (!user) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.welcomeSection}>
                    <Text style={styles.welcomeText}>Hello, {user?.name || 'User'}</Text>
                    <Text style={styles.roleText}>{isAdmin ? 'Administrator' : 'Engineer'}</Text>
                </View>
                <TouchableOpacity
                    style={styles.profileIcon}
                    onPress={() => navigation.navigate('Profile')}
                >
                    <UserIcon size={24} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.filterSection}>
                <View style={styles.searchBar}>
                    <Search size={20} color={COLORS.textSecondary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search by customer..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                <View style={styles.filterRow}>
                    <TouchableOpacity
                        style={styles.filterChip}
                        onPress={() => setFilterModalVisible(true)}
                    >
                        <Filter size={14} color={COLORS.primary} />
                        <Text style={styles.filterChipText}>{filterMonth} {filterYear}</Text>
                    </TouchableOpacity>
                    {isAdmin && (
                        <TouchableOpacity
                            style={styles.exportBtn}
                            onPress={() => exportToExcel(filteredMovements, profiles)}
                        >
                            <Download size={16} color={COLORS.white} />
                            <Text style={styles.exportBtnText}>Export</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <FlatList
                data={filteredMovements}
                renderItem={renderMovementItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                refreshing={loading}
                onRefresh={loadMovements}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <FileText size={60} color={COLORS.border} />
                        <Text style={styles.emptyText}>No records found for this period.</Text>
                    </View>
                }
            />

            {!isAdmin && (
                <TouchableOpacity
                    style={[styles.fab, { bottom: 30 + insets.bottom }]}
                    onPress={() => navigation.navigate('NewMovement')}
                >
                    <Plus size={30} color={COLORS.white} />
                </TouchableOpacity>
            )}

            {/* Movement Details Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={detailsModalVisible}
                onRequestClose={() => setDetailsModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { maxHeight: '90%' }]}>
                        <View style={styles.detailsHeader}>
                            <Text style={styles.modalTitle}>Movement Details</Text>
                            <TouchableOpacity onPress={() => setDetailsModalVisible(false)}>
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
                                        onPress={() => toggleActionProgress(item.id)}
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
                                        setDetailsModalVisible(false);
                                        openRemarkModal(selectedMovement);
                                    }}
                                >
                                    <MessageCircle size={20} color={COLORS.white} />
                                    <Text style={styles.addRemarkBtnText}>Edit Remark</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.deleteBtn}
                                    onPress={handleDeleteMovement}
                                >
                                    <Trash2 size={20} color={COLORS.error} />
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
            </Modal>

            {/* Admin Remark Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={remarkModalVisible}
                onRequestClose={() => setRemarkModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Admin Remark</Text>
                        <TextInput
                            style={styles.remarkInput}
                            placeholder="Enter your remarks here..."
                            multiline
                            numberOfLines={4}
                            value={remarkText}
                            onChangeText={setRemarkText}
                        />

                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={styles.cancelBtn}
                                onPress={() => setRemarkModalVisible(false)}
                            >
                                <Text style={styles.cancelBtnText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.saveBtn} onPress={saveRemark}>
                                <Text style={styles.saveBtnText}>Save Remark</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Month/Year Filter Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={filterModalVisible}
                onRequestClose={() => setFilterModalVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setFilterModalVisible(false)}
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
                                            setFilterModalVisible(false);
                                        }}
                                    >
                                        <Text style={[styles.monthText, filterMonth === m && styles.monthTextActive]}>{m}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </ScrollView>

                        <TouchableOpacity
                            style={styles.applyBtn}
                            onPress={() => setFilterModalVisible(false)}
                        >
                            <Text style={styles.applyBtnText}>Apply Filter</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: SPACING.lg,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    welcomeText: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.text,
    },
    roleText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    profileIcon: {
        width: 45,
        height: 45,
        borderRadius: 25,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterSection: {
        padding: SPACING.md,
        backgroundColor: COLORS.white,
        ...SHADOWS.light,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderRadius: SIZES.radiusSm,
        paddingHorizontal: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        height: 45,
        marginBottom: SPACING.md,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
    },
    filterRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    filterChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E0F2FE',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        gap: 6,
    },
    filterChipText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.primary,
    },
    exportBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.success,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: SIZES.radiusSm,
        gap: 8,
    },
    exportBtnText: {
        color: COLORS.white,
        fontWeight: '700',
        fontSize: 14,
    },
    listContent: {
        padding: SPACING.md,
        paddingBottom: 100,
    },
    recordCard: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SPACING.md,
        marginBottom: SPACING.md,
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
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    badge: {
        backgroundColor: COLORS.glassDark,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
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
    visitDate: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusCompleted: {
        backgroundColor: '#DCFCE7',
    },
    statusPending: {
        backgroundColor: '#FEF9C3',
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#14532D',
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
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 25,
        width: 65,
        height: 65,
        borderRadius: 35,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.medium,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        marginTop: 20,
        color: COLORS.textSecondary,
        fontSize: 16,
    },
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
    modalTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 5,
    },
    modalSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 20,
    },
    remarkInput: {
        backgroundColor: '#F8FAFC',
        borderRadius: SIZES.radiusSm,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 15,
        height: 120,
        textAlignVertical: 'top',
        fontSize: 15,
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 20,
        gap: 12,
    },
    cancelBtn: {
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    cancelBtnText: {
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    saveBtn: {
        backgroundColor: COLORS.primary,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    saveBtnText: {
        color: COLORS.white,
        fontWeight: '700',
    },
    // Details Modal Styles
    detailsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingBottom: 15,
    },
    detailsScroll: {
        marginBottom: 20,
    },
    detailSection: {
        marginBottom: 20,
    },
    detailSectionHalf: {
        flex: 1,
    },
    detailRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    detailLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
    },
    detailValueSub: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    bulletRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: 8,
        paddingLeft: 5,
    },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
        marginTop: 7,
        marginRight: 10,
    },
    bulletText: {
        fontSize: 15,
        color: COLORS.text,
        flex: 1,
        lineHeight: 22,
    },
    actionItemMini: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        gap: 10,
        backgroundColor: '#F8FAFC',
        padding: 10,
        borderRadius: 8,
    },
    actionTextMini: {
        fontSize: 14,
        color: COLORS.text,
        flex: 1,
    },
    actionTextCompleted: {
        textDecorationLine: 'line-through',
        color: COLORS.textSecondary,
    },
    emptyDetailText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontStyle: 'italic',
        marginTop: 5,
    },
    remarkSection: {
        backgroundColor: '#F0F9FF',
        padding: 15,
        borderRadius: 12,
        marginTop: 10,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
    },
    remarkTextLarge: {
        fontSize: 15,
        color: COLORS.primary,
        fontWeight: '600',
        lineHeight: 22,
    },
    addRemarkBtnLarge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.primary,
        paddingVertical: 14,
        borderRadius: 12,
        gap: 10,
        ...SHADOWS.medium,
    },
    addRemarkBtnText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '700',
    },
    adminActionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.lg,
        gap: 12,
    },
    deleteBtn: {
        flex: 1,
        height: 56,
        backgroundColor: '#FEE2E2',
        borderRadius: SIZES.md,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: COLORS.error,
    },
    // Filter Modal Styles
    filterModalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: SIZES.radiusLg,
        borderTopRightRadius: SIZES.radiusLg,
        padding: SIZES.padding,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        ...SHADOWS.large,
    },
    filterLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.textSecondary,
        marginBottom: 10,
        marginTop: 15,
    },
    pickerRow: {
        flexDirection: 'row',
        gap: 10,
    },
    pickerItem: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
        alignItems: 'center',
    },
    pickerItemActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    pickerText: {
        color: COLORS.text,
        fontWeight: '600',
    },
    pickerTextActive: {
        color: COLORS.white,
    },
    monthScroll: {
        maxHeight: 250,
    },
    monthGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    monthItem: {
        width: '31%',
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
        alignItems: 'center',
        marginBottom: 8,
    },
    monthItemActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    monthText: {
        fontSize: 13,
        color: COLORS.text,
        fontWeight: '500',
    },
    monthTextActive: {
        color: COLORS.white,
        fontWeight: '700',
    },
    pssrBadge: {
        backgroundColor: '#C81E1E', // Gainwell Red or distinct purple? User said PSSR. I'll use a strong color.
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        marginLeft: 8,
    },
    pssrBadgeText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: '800',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    applyBtn: {
        backgroundColor: COLORS.primary,
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
    },
    applyBtnText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '700',
    }
});

export default DashboardPage;
