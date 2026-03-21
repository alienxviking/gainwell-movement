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
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { User as UserIcon, Check, X, ShieldAlert, LogOut } from 'lucide-react-native';
import CustomAlert from '../components/CustomAlert';

const AdminDashboardPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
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
        <View style={styles.requestCard}>
            <View style={styles.cardHeader}>
                <View style={styles.avatarMini}>
                    <UserIcon size={20} color={COLORS.primary} />
                </View>
                <View style={styles.userInfo}>
                    <Text style={styles.userName}>{item.user_name}</Text>
                    <Text style={styles.userEmail}>{item.user_email}</Text>
                </View>
                <Text style={styles.requestDate}>
                    {new Date(item.created_at).toLocaleDateString()}
                </Text>
            </View>

            <View style={styles.cardActions}>
                <TouchableOpacity
                    style={[styles.actionBtn, styles.rejectBtn]}
                    onPress={() => handleAction(item.id, item.user_id, 'rejected')}
                >
                    <X size={18} color="#EF4444" />
                    <Text style={styles.rejectBtnText}>Reject</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionBtn, styles.approveBtn]}
                    onPress={() => handleAction(item.id, item.user_id, 'approved')}
                >
                    <Check size={18} color={COLORS.white} />
                    <Text style={styles.approveBtnText}>Approve</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: Math.max(insets.top + 20, 60) }]}>
                <View style={styles.welcomeSection}>
                    <Text style={styles.welcomeText}>Hello, Admin</Text>
                    <Text style={styles.roleText}>Super Administrator Panel</Text>
                </View>
                <TouchableOpacity
                    style={styles.logoutBtn}
                    onPress={() => {
                        CustomAlert.alert('Logout', 'Are you sure you want to logout?', [
                            { text: 'Cancel', style: 'cancel' },
                            { text: 'Logout', onPress: logout, style: 'destructive' }
                        ]);
                    }}
                >
                    <LogOut size={24} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.titleSection}>
                <Text style={styles.sectionTitle}>Pending Requests</Text>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{requests.length}</Text>
                </View>
            </View>

            <FlatList
                data={requests}
                renderItem={renderRequestItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={loadRequests} color={COLORS.primary} />
                }
                ListEmptyComponent={
                    !loading && (
                        <View style={styles.emptyState}>
                            <ShieldAlert size={60} color={COLORS.border} />
                            <Text style={styles.emptyText}>No pending admin requests.</Text>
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
        backgroundColor: '#FAFAFA',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
        paddingBottom: SPACING.lg,
        backgroundColor: COLORS.white,
        ...SHADOWS.light,
    },
    welcomeSection: {
        flex: 1,
    },
    welcomeText: {
        fontSize: 28,
        fontWeight: '900',
        color: '#18181B',
        letterSpacing: -1,
    },
    roleText: {
        fontSize: 15,
        color: COLORS.primary,
        fontWeight: '700',
        marginTop: 2,
    },
    logoutBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F4F4F5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
        marginTop: 24,
        marginBottom: 16,
        gap: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#18181B',
    },
    badge: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 100,
    },
    badgeText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '900',
    },
    listContent: {
        padding: SPACING.lg,
        paddingBottom: 40,
    },
    requestCard: {
        backgroundColor: COLORS.white,
        borderRadius: 24,
        padding: 20,
        marginBottom: 16,
        ...SHADOWS.light,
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
        backgroundColor: '#F1F5F9',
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
        color: '#18181B',
    },
    userEmail: {
        fontSize: 14,
        color: '#64748B',
        fontWeight: '500',
    },
    requestDate: {
        fontSize: 12,
        color: '#94A3B8',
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
        backgroundColor: COLORS.primary,
    },
    approveBtnText: {
        color: COLORS.white,
        fontWeight: '700',
        fontSize: 14,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 80,
    },
    emptyText: {
        marginTop: 16,
        color: '#94A3B8',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default AdminDashboardPage;
