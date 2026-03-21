import CustomAlert from '../components/CustomAlert';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useMovements } from '../context/MovementContext';
import { useTheme } from '../context/ThemeContext';
import {
    ArrowLeft,
    SunMoon,
    User,
    ChevronRight,
    Bell,
    Shield,
    HelpCircle,
    LogOut
} from 'lucide-react-native';

const ProfilePage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { user, isAdmin, logout, requestAdminStatus } = useAuth();
    const { isDark, toggleTheme, colors, spacing, shadows } = useTheme();

    const MenuRow = ({ icon: Icon, title, iconBg, iconColor, onPress }) => (
        <TouchableOpacity style={styles.menuRow} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.menuLeft}>
                <View style={[styles.menuIconWrapper, { backgroundColor: iconBg }]}>
                    <Icon size={20} color={iconColor} />
                </View>
                <Text style={[styles.menuTitle, { color: colors.text }]}>{title}</Text>
            </View>
            <ChevronRight size={20} color={colors.textSecondary} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={[styles.topBar, { paddingTop: Math.max(insets.top + 10, 40), paddingHorizontal: spacing.lg }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.iconBtn, { backgroundColor: colors.surface, ...shadows.light }]}>
                    <ArrowLeft size={20} color={colors.text} strokeWidth={2.5} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.iconBtn, { backgroundColor: colors.surface, ...shadows.light }]} onPress={toggleTheme}>
                    <SunMoon size={20} color={isDark ? "#FBBF24" : colors.text} strokeWidth={2.5} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Avatar Section */}
                <View style={styles.avatarSection}>
                    <View style={[styles.avatarGlow, { backgroundColor: isDark ? colors.inputBackground : '#F3F4F6' }]}>
                        <View style={[styles.avatarCircle, { backgroundColor: colors.surface, ...shadows.medium }]}>
                            <User size={48} color={colors.primary} strokeWidth={2} />
                        </View>
                    </View>
                    <Text style={[styles.userName, { color: colors.text }]}>{user?.name || 'User Name'}</Text>
                    <Text style={[styles.userEmail, { color: colors.textSecondary }]}>{user?.email || 'user@gainwellindia.com'}</Text>
                </View>

                {/* Settings Menu Card */}
                <View style={[styles.menuCard, { backgroundColor: colors.surface, ...shadows.light }]}>
                    <MenuRow
                        icon={User}
                        title="Account"
                        iconBg={isDark ? "rgba(139, 92, 246, 0.15)" : "#EDE9FE"} 
                        iconColor="#8B5CF6"
                        onPress={() => navigation.navigate('AccountSettings')}
                    />
                    <View style={styles.divider} />
                    <MenuRow
                        icon={Shield}
                        title="Request Admin"
                        iconBg={isDark ? "rgba(245, 158, 11, 0.15)" : "#FEF3C7"}
                        iconColor="#F59E0B"
                        onPress={async () => {
                            if (isAdmin) {
                                CustomAlert.alert('Admin', 'You are already an admin!');
                                return;
                            }
                            try {
                                const result = await requestAdminStatus();
                                if (result.alreadyExists) {
                                    CustomAlert.alert('Admin Request', 'Your request is already pending approval.');
                                } else {
                                    CustomAlert.alert('Admin Request', 'Request sent successfully!');
                                }
                            } catch (error) {
                                CustomAlert.alert('Error', 'Failed to send request. Please try again.');
                            }
                        }}
                    />
                    <View style={styles.divider} />
                    <MenuRow
                        icon={Bell}
                        title="Notifications"
                        iconBg={isDark ? "rgba(14, 165, 233, 0.15)" : "#E0F2FE"}
                        iconColor="#0EA5E9"
                        onPress={() => navigation.navigate('NotificationSettings')}
                    />
                    <View style={styles.divider} />
                    <MenuRow
                        icon={HelpCircle}
                        title="Help & Support"
                        iconBg={isDark ? "rgba(34, 197, 94, 0.15)" : "#DCFCE7"}
                        iconColor="#22C55E"
                        onPress={() => { }}
                    />
                    <View style={styles.divider} />
                    <MenuRow
                        icon={LogOut}
                        title="Sign Out"
                        iconBg={isDark ? "rgba(239, 68, 68, 0.15)" : "#FEE2E2"}
                        iconColor="#EF4444"
                        onPress={() => {
                            CustomAlert.alert('Sign Out', 'Are you sure you want to sign out?', [
                                { text: 'Cancel', style: 'cancel' },
                                { text: 'Sign Out', onPress: logout, style: 'destructive' }
                            ]);
                        }}
                    />
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 40,
    },
    iconBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 60,
    },
    avatarSection: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 40,
    },
    avatarGlow: {
        width: 140,
        height: 140,
        borderRadius: 70,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    avatarCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
    userName: {
        fontSize: 28,
        fontWeight: '900',
        letterSpacing: -0.5,
        marginBottom: 6,
    },
    userEmail: {
        fontSize: 15,
        fontWeight: '500',
    },
    menuCard: {
        borderRadius: 32,
        paddingVertical: 12,
        paddingHorizontal: 16,
        elevation: 3,
    },
    menuRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 8,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 16, 
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 2,
    },
    menuSubtitle: {
        fontSize: 13,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        marginLeft: 70, 
    }
});

export default ProfilePage;
