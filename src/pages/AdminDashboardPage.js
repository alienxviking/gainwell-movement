import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    RefreshControl
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { User as UserIcon, Check, X, ShieldAlert, LogOut } from 'lucide-react-native';
import CustomAlert from '../components/CustomAlert';

const AdminDashboardPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
    const { user, fetchAdminRequests, updateAdminRequestStatus, logout } = useAuth();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadRequests = async () => {
        setLoading(true);
        try {
            const data = await fetchAdminRequests();
            setRequests(data);
        } catch (error) {
            console.error('Failed to load requests:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRequests();
    }, []);

    const handleAction = async (requestId, targetUserId, status) => {
        const actionLabel = status === 'approved' ? 'Approve' : 'Reject';
        
        CustomAlert.alert(
            `${actionLabel} Request`,
            `Are you sure you want to ${actionLabel.toLowerCase()} this admin request?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: actionLabel,
                    style: status === 'approved' ? 'default' : 'destructive',
                    onPress: async () => {
                        try {
                            await updateAdminRequestStatus(requestId, targetUserId, status);
                            CustomAlert.alert('Success', `Request ${status} successfully.`);
                            loadRequests(); // Refresh the list
                        } catch (error) {
                            CustomAlert.alert('Error', `Failed to ${status} request.`);
                        }
                    }
                }
            ]
        );
    };

    const renderRequestItem = ({ item }) => (
        <View style={[styles.requestCard, { backgroundColor: colors.surface, ...shadows.light }]}>
            <View style={styles.cardHeader}>
                <View style={[styles.avatarMini, { backgroundColor: colors.inputBackground }]}>
                    <UserIcon size={20} color={colors.primary} />
                </View>
                <View style={styles.userInfo}>
                    <Text style={[styles.userName, { color: colors.text }]}>{item.user_name}</Text>
                    <Text style={[styles.userEmail, { color: colors.textSecondary }]}>{item.user_email}</Text>
                </View>
                <Text style={[styles.requestDate, { color: colors.textSecondary }]}>
                    {new Date(item.created_at).toLocaleDateString()}
                </Text>
            </View>

            <View style={styles.cardActions}>
                <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : '#FFF1F2' }]}
                    onPress={() => handleAction(item.id, item.user_id, 'rejected')}
                >
                    <X size={18} color="#EF4444" />
                    <Text style={[styles.rejectBtnText, { color: '#EF4444' }]}>Reject</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: colors.primary }]}
                    onPress={() => handleAction(item.id, item.user_id, 'approved')}
                >
                    <Check size={18} color={colors.white} />
                    <Text style={[styles.approveBtnText, { color: colors.white }]}>Approve</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { 
                paddingTop: Math.max(insets.top + 20, 60),
                backgroundColor: colors.surface,
                ...shadows.light
            }]}>
                <View style={styles.welcomeSection}>
                    <Text style={[styles.welcomeText, { color: colors.text }]}>Hello, Admin</Text>
                    <Text style={[styles.roleText, { color: colors.primary }]}>Super Administrator Panel</Text>
                </View>
                <TouchableOpacity
                    style={[styles.logoutBtn, { backgroundColor: colors.inputBackground }]}
                    onPress={() => {
                        CustomAlert.alert('Logout', 'Are you sure you want to logout?', [
                            { text: 'Cancel', style: 'cancel' },
                            { text: 'Logout', onPress: logout, style: 'destructive' }
                        ]);
                    }}
                >
                    <LogOut size={24} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.titleSection}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Pending Requests</Text>
                <View style={[styles.badge, { backgroundColor: colors.primary }]}>
                    <Text style={[styles.badgeText, { color: colors.white }]}>{requests.length}</Text>
                </View>
            </View>

            <FlatList
                data={requests}
                renderItem={renderRequestItem}
                keyExtractor={item => item.id}
                contentContainerStyle={[styles.listContent, { padding: spacing.lg }]}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={loadRequests} color={colors.primary} />
                }
                ListEmptyComponent={
                    !loading && (
                        <View style={styles.emptyState}>
                            <ShieldAlert size={60} color={colors.border} />
                            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No pending admin requests.</Text>
                        </View>
                    )
                }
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
        paddingBottom: 24,
    },
    welcomeSection: {
        flex: 1,
    },
    welcomeText: {
        fontSize: 28,
        fontWeight: '900',
        letterSpacing: -1,
    },
    roleText: {
        fontSize: 15,
        fontWeight: '700',
        marginTop: 2,
    },
    logoutBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 16,
        gap: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 100,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '900',
    },
    listContent: {
        paddingBottom: 40,
    },
    requestCard: {
        borderRadius: 24,
        padding: 20,
        marginBottom: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarMini: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 17,
        fontWeight: '800',
    },
    userEmail: {
        fontSize: 14,
        fontWeight: '500',
    },
    requestDate: {
        fontSize: 12,
        fontWeight: '600',
    },
    cardActions: {
        flexDirection: 'row',
        gap: 12,
    },
    actionBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 100,
        gap: 8,
    },
    rejectBtn: {
        backgroundColor: '#FFF1F2',
    },
    rejectBtnText: {
        color: '#E11D48',
        fontWeight: '700',
        fontSize: 14,
    },
    approveBtn: {
    },
    approveBtnText: {
        fontWeight: '700',
        fontSize: 14,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 80,
    },
    emptyText: {
        marginTop: 16,
        fontSize: 16,
        fontWeight: '600',
    },
});

export default AdminDashboardPage;
