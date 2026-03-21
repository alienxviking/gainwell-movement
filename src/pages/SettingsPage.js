import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Switch,
    Alert
} from 'react-native';
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import {
    ArrowLeft,
    Bell,
    Volume2,
    Mail,
    Moon,
    LogOut,
    Lock
} from 'lucide-react-native';

const SettingsPage = ({ navigation }) => {
    const { logout } = useAuth();
    
    // UI State for toggles
    const [pushEnabled, setPushEnabled] = useState(true);
    const [soundsEnabled, setSoundsEnabled] = useState(true);
    const [emailEnabled, setEmailEnabled] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    const handleLogout = () => {
        Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Sign Out', onPress: logout, style: 'destructive' }
        ]);
    };

    const SettingRow = ({ icon: Icon, label, value, onToggle, iconColor, iconBg }) => (
        <View style={styles.settingRow}>
            <View style={styles.leftGroup}>
                <View style={[styles.iconWrapper, { backgroundColor: iconBg }]}>
                    <Icon size={18} color={iconColor} />
                </View>
                <Text style={styles.rowLabel}>{label}</Text>
            </View>
            <Switch
                trackColor={{ false: '#E4E4E7', true: '#B9A2D8' }} // Lilac track when on
                thumbColor={value ? '#ffffff' : '#f4f3f4'}
                ios_backgroundColor="#E4E4E7"
                onValueChange={onToggle}
                value={value}
            />
        </View>
    );

    const ActionRow = ({ icon: Icon, label, onPress, iconColor, iconBg, danger }) => (
        <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.leftGroup}>
                <View style={[styles.iconWrapper, { backgroundColor: iconBg }]}>
                    <Icon size={18} color={iconColor} />
                </View>
                <Text style={[styles.rowLabel, danger && { color: COLORS.error }]}>{label}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.topBar}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtnWrapper}>
                    <ArrowLeft size={20} color={COLORS.primary} strokeWidth={2.5} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                {/* Notifications Module */}
                <Text style={styles.sectionHeader}>Notifications</Text>
                <View style={styles.cardGroup}>
                    <SettingRow 
                        icon={Bell} label="Push Notifications" value={pushEnabled} onToggle={setPushEnabled}
                        iconColor="#3B82F6" iconBg="#DBEAFE"
                    />
                    <View style={styles.divider} />
                    <SettingRow 
                        icon={Volume2} label="Notification Sounds" value={soundsEnabled} onToggle={setSoundsEnabled}
                        iconColor="#F59E0B" iconBg="#FEF3C7"
                    />
                    <View style={styles.divider} />
                    <SettingRow 
                        icon={Mail} label="Email Updates" value={emailEnabled} onToggle={setEmailEnabled}
                        iconColor="#10B981" iconBg="#D1FAE5"
                    />
                </View>

                {/* Preferences Module */}
                <Text style={styles.sectionHeader}>Preferences</Text>
                <View style={styles.cardGroup}>
                    <SettingRow 
                        icon={Moon} label="Dark Theme (Preview)" value={darkMode} onToggle={setDarkMode}
                        iconColor="#8B5CF6" iconBg="#EDE9FE" // Deep purple / light purple
                    />
                </View>

                {/* Account Module */}
                <Text style={styles.sectionHeader}>Account</Text>
                <View style={styles.cardGroup}>
                    <ActionRow 
                        icon={Lock} label="Change Password" onPress={() => console.log('Change pw')}
                        iconColor="#64748B" iconBg="#F1F5F9"
                    />
                    <View style={styles.divider} />
                    <ActionRow 
                        icon={LogOut} label="Log Out" onPress={handleLogout} danger
                        iconColor="#EF4444" iconBg="#FEE2E2"
                    />
                </View>
                
                <Text style={styles.versionText}>Gainwell Movement v2.1.0</Text>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAFAFA', // Soft off-white
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.lg,
        paddingTop: 40,
        paddingBottom: SPACING.md,
    },
    backBtnWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.light,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#18181B',
        letterSpacing: -0.5,
    },
    scrollContent: {
        paddingHorizontal: SPACING.lg,
        paddingBottom: 60,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: '800',
        color: COLORS.textSecondary,
        marginTop: SPACING.xl,
        marginBottom: SPACING.sm,
        marginLeft: 4,
    },
    cardGroup: {
        backgroundColor: COLORS.white,
        borderRadius: 24, // Highly rounded
        paddingVertical: 8,
        ...SHADOWS.light,
        elevation: 2,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: SPACING.md,
    },
    leftGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconWrapper: {
        width: 38,
        height: 38,
        borderRadius: 12, // soft squircle wrapper for icons
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    rowLabel: {
        fontSize: 16,
        color: '#18181B',
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#F4F4F5',
        marginLeft: 66, // indent past icon
    },
    versionText: {
        textAlign: 'center',
        marginTop: 40,
        color: '#A1A1AA',
        fontSize: 13,
        fontWeight: '600',
    }
});

export default SettingsPage;
