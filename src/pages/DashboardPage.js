import CustomAlert from '../components/CustomAlert';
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
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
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
    const { colors, spacing, shadows, sizes } = useTheme();
    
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
            CustomAlert.alert('Success', 'Remark updated.');
        } catch (error) {
            CustomAlert.alert('Error', 'Failed to update remark');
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
            CustomAlert.alert('Error', 'Failed to update progress');
        }
    };

    const handleDeleteMovement = async () => {
        CustomAlert.alert(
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
                            CustomAlert.alert('Deleted', 'Record has been removed.');
                        } catch (error) {
                            CustomAlert.alert('Error', 'Failed to delete record');
                        }
                    }
                }
            ]
        );
    };

    if (!user) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { 
                paddingTop: Math.max(insets.top + 20, 60),
                backgroundColor: colors.surface,
                ...shadows.light
            }]}>
                <View style={styles.welcomeSection}>
                    <Text style={[styles.welcomeText, { color: colors.text }]} numberOfLines={1}>Hello, {user?.name.split(' ')[0] || 'User'}</Text>
                    <Text style={[styles.roleText, { color: colors.textSecondary }]}>{isAdmin ? 'Administrator' : 'Engineer'}</Text>
                </View>
                <TouchableOpacity
                    style={[styles.profileIcon, { backgroundColor: colors.inputBackground }]}
                    onPress={() => navigation.navigate('Profile')}
                >
                    <UserIcon size={24} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <View style={[styles.filterSection, { backgroundColor: colors.background }]}>
                <View style={[styles.searchBar, { backgroundColor: colors.inputBackground }]}>
                    <Search size={20} color={colors.textSecondary} />
                    <TextInput
                        style={[styles.searchInput, { color: colors.text }]}
                        placeholder="Search by customer..."
                        placeholderTextColor={colors.textSecondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                <View style={styles.filterRow}>
                    <TouchableOpacity
                        style={[styles.filterChip, { backgroundColor: colors.inputBackground }]}
                        onPress={() => setFilterModalVisible(true)}
                    >
                        <Filter size={14} color={colors.textSecondary} />
                        <Text style={[styles.filterChipText, { color: colors.textSecondary }]}>{filterMonth} {filterYear}</Text>
                    </TouchableOpacity>
                    {isAdmin && (
                        <TouchableOpacity
                            style={[styles.exportBtn, { backgroundColor: colors.inputBackground }]}
                            onPress={() => exportToExcel(filteredMovements, profiles)}
                        >
                            <Download size={14} color={colors.text} />
                            <Text style={[styles.exportBtnText, { color: colors.primary }]}>Export CSV</Text>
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
                contentContainerStyle={[styles.listContent, { padding: spacing.lg }]}
                refreshing={loading}
                onRefresh={loadMovements}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <FileText size={60} color={colors.border} />
                        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No records found for this period.</Text>
                    </View>
                }
            />

            {!isAdmin && (
                <TouchableOpacity
                    style={[styles.fab, { 
                        bottom: 30 + insets.bottom,
                        backgroundColor: colors.primary,
                        ...shadows.premium
                    }]}
                    onPress={() => navigation.navigate('NewMovement')}
                >
                    <Plus size={30} color={colors.white} />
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
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    welcomeSection: {
        flex: 1, 
        marginRight: 15,
    },
    welcomeText: {
        fontSize: 28, 
        fontWeight: '900',
        letterSpacing: -1,
    },
    roleText: {
        fontSize: 15,
        fontWeight: '600',
        marginTop: 2,
    },
    profileIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterSection: {
        paddingHorizontal: 20,
        paddingBottom: 16,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 100,
        paddingHorizontal: 24,
        height: 64,
        marginBottom: 20,
    },
    searchInput: {
        flex: 1,
        marginLeft: 12,
        fontSize: 16,
        fontWeight: '600',
    },
    filterRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    filterChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 16,
        gap: 8,
    },
    filterChipText: {
        fontSize: 14,
        fontWeight: '700',
    },
    exportBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 16,
        gap: 8,
    },
    exportBtnText: {
        fontWeight: '700',
        fontSize: 14,
    },
    listContent: {
        paddingBottom: 120,
    },
    fab: {
        position: 'absolute',
        right: 25,
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        marginTop: 20,
        fontSize: 16,
        fontWeight: '500',
    },
});

export default DashboardPage;
