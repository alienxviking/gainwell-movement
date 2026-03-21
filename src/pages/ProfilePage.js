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
import { COLORS, SPACING, SHADOWS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { useMovements } from '../context/MovementContext';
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

    const MenuRow = ({ icon: Icon, title, iconBg, iconColor, onPress }) => (
        <TouchableOpacity style={styles.menuRow} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.menuLeft}>
                <View style={[styles.menuIconWrapper, { backgroundColor: iconBg }]}>
                    <Icon size={20} color={iconColor} />
                </View>
                <Text style={styles.menuTitle}>{title}</Text>
            </View>
            <ChevronRight size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={[styles.topBar, { paddingTop: Math.max(insets.top + 10, 40), paddingHorizontal: SPACING.lg }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
                    <ArrowLeft size={20} color="#18181B" strokeWidth={2.5} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Settings')}>
                    <SunMoon size={20} color="#18181B" strokeWidth={2.5} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Avatar Section */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarGlow}>
                        <View style={styles.avatarCircle}>
                            <User size={48} color={COLORS.primary} strokeWidth={2} />
                        </View>
                    </View>
                    <Text style={styles.userName}>{user?.name || 'User Name'}</Text>
                    <Text style={styles.userEmail}>{user?.email || 'user@gainwellindia.com'}</Text>
                </View>

                {/* Settings Menu Card */}
                <View style={styles.menuCard}>
                    <MenuRow
                        icon={User}
                        title="Account"
                        iconBg="#EDE9FE" // Light purple
                        iconColor="#8B5CF6"
                        onPress={() => navigation.navigate('AccountSettings')}
                    />
                    <View style={styles.divider} />
                    <MenuRow
                        icon={Shield}
                        title="Request Admin"
                        iconBg="#FEF3C7" // Light yellow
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
                        iconBg="#E0F2FE" // Light blue
                        iconColor="#0EA5E9"
                        onPress={() => navigation.navigate('NotificationSettings')}
                    />
                    <View style={styles.divider} />
                    <MenuRow
                        icon={HelpCircle}
                        title="Help & Support"
                        iconBg="#DCFCE7" // Light green
                        iconColor="#22C55E"
                        onPress={() => { }}
                    />
                    <View style={styles.divider} />
                    <MenuRow
                        icon={LogOut}
                        title="Sign Out"
                        iconBg="#FEE2E2" // Light red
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
        backgroundColor: '#FAFAFA', // Exact soft off-white from the image
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
        paddingTop: 40,
        paddingBottom: SPACING.md,
    },
    iconBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.light,
        elevation: 2,
    },
    scrollContent: {
        paddingHorizontal: SPACING.xl,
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
        backgroundColor: '#F3F4F6', // Outer faint glow
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    avatarCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.medium,
        elevation: 5,
    },
    userName: {
        fontSize: 28,
        fontWeight: '900',
        color: '#18181B',
        letterSpacing: -0.5,
        marginBottom: 6,
    },
    userEmail: {
        fontSize: 15,
        color: '#A1A1AA',
        fontWeight: '500',
    },
    menuCard: {
        backgroundColor: COLORS.white,
        borderRadius: 32,
        paddingVertical: 12,
        paddingHorizontal: SPACING.md,
        ...SHADOWS.light,
        elevation: 3,
    },
    menuRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: SPACING.sm,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 16, // Soft squircle for icons inside
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuTitle: {
        fontSize: 16,
        color: '#18181B',
        fontWeight: '700',
        marginBottom: 2,
    },
    menuSubtitle: {
        fontSize: 13,
        color: '#A1A1AA',
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#F4F4F5',
        marginLeft: 70, // skip the icon horizontally
    }
});

export default ProfilePage;
