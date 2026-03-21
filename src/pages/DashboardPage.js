import React, { useState, useMemo } from 'react';
import {
    StyleSheet,
    View,
    Text,
    FlatList,
    TouchableOpacity,
    TextInput,
    Alert,
    ActivityIndicator
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { Plus, Search, Filter, FileText, Download, User as UserIcon } from 'lucide-react-native';
import { exportToExcel } from '../utils/exportUtils';
import { useMovements } from '../context/MovementContext';

// Import newly extracted components
import MovementCard from '../components/MovementCard';
import RemarkModal from '../components/modals/RemarkModal';
import MovementDetailsModal from '../components/modals/MovementDetailsModal';
import FilterModal from '../components/modals/FilterModal';

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

// Generate years dynamically from current year - 1 to current year + 3
const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 5 }, (_, i) => (currentYear - 1 + i).toString());

const DashboardPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { user, isAdmin } = useAuth();
    
    const currentMonthName = MONTHS[new Date().getMonth()];
    const currentYearStr = currentYear.toString();

    const [filterMonth, setFilterMonth] = useState(currentMonthName);
    const [filterYear, setFilterYear] = useState(currentYearStr);
    const [searchQuery, setSearchQuery] = useState('');
    
    // Modal visibilities
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [remarkModalVisible, setRemarkModalVisible] = useState(false);
    const [detailsModalVisible, setDetailsModalVisible] = useState(false);

    // Selected state
    const [selectedMovement, setSelectedMovement] = useState(null);
    const [remarkText, setRemarkText] = useState('');

    const { movements, profiles, loading, loadMovements, updateMovement, deleteMovement } = useMovements();

    // Memoize the filtered list so it doesn't recalculate on meaningless renders
    const filteredMovements = useMemo(() => {
        return movements.filter(m => {
            // 1. Search filter
            const matchesSearch = (m.customer_name || '').toLowerCase().includes(searchQuery.toLowerCase());

            // 2. Month/Year filter
            const monthIdx = MONTHS.indexOf(filterMonth) + 1;
            const yearStr = filterYear;

            // Supabase date is YYYY-MM-DD
            if (!m.visit_date) return false;
            const dateParts = m.visit_date.split('-'); // [YYYY, MM, DD]
            const matchesMonth = parseInt(dateParts[1], 10) === monthIdx;
            const matchesYear = dateParts[0] === yearStr;

            return matchesSearch && matchesMonth && matchesYear;
        });
    }, [movements, searchQuery, filterMonth, filterYear]);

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
                renderItem={({ item }) => (
                    <MovementCard
                        item={item}
                        isAdmin={isAdmin}
                        onOpenDetails={openDetailsModal}
                        onOpenRemark={openRemarkModal}
                    />
                )}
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

            {/* Extracted Modals */}
            <MovementDetailsModal
                visible={detailsModalVisible}
                onClose={() => setDetailsModalVisible(false)}
                selectedMovement={selectedMovement}
                isAdmin={isAdmin}
                onToggleAction={toggleActionProgress}
                onDelete={handleDeleteMovement}
                onOpenRemark={openRemarkModal}
            />

            <RemarkModal
                visible={remarkModalVisible}
                onClose={() => setRemarkModalVisible(false)}
                remarkText={remarkText}
                setRemarkText={setRemarkText}
                onSave={saveRemark}
            />

            <FilterModal
                visible={filterModalVisible}
                onClose={() => setFilterModalVisible(false)}
                filterYear={filterYear}
                setFilterYear={setFilterYear}
                filterMonth={filterMonth}
                setFilterMonth={setFilterMonth}
                YEARS={YEARS}
                MONTHS={MONTHS}
            />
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
});

export default DashboardPage;
