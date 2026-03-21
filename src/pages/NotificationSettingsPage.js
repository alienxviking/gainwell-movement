import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Switch,
} from 'react-native';
import { COLORS, SPACING, SHADOWS } from '../constants/theme';
import { ArrowLeft, Bell, Volume2, Mail } from 'lucide-react-native';

const NotificationSettingsPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [pushEnabled, setPushEnabled] = useState(true);
    const [soundsEnabled, setSoundsEnabled] = useState(true);
    const [emailEnabled, setEmailEnabled] = useState(false);

    const SettingRow = ({ icon: Icon, label, value, onToggle, iconColor, iconBg }) => (
        <View style={styles.settingRow}>
            <View style={styles.leftGroup}>
                <View style={[styles.iconWrapper, { backgroundColor: iconBg }]}>
                    <Icon size={18} color={iconColor} />
                </View>
                <Text style={styles.rowLabel}>{label}</Text>
            </View>
            <Switch
                trackColor={{ false: '#E4E4E7', true: '#B9A2D8' }}
                thumbColor={value ? '#ffffff' : '#f4f3f4'}
                ios_backgroundColor="#E4E4E7"
                onValueChange={onToggle}
                value={value}
            />
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={[styles.topBar, { paddingTop: Math.max(insets.top + 10, 40) }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtnWrapper}>
                    <ArrowLeft size={20} color={COLORS.primary} strokeWidth={2.5} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notifications</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                <Text style={styles.sectionHeader}>Alert Preferences</Text>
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

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAFAFA',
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
        borderRadius: 24,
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
        borderRadius: 12,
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
        marginLeft: 66,
    }
});

export default NotificationSettingsPage;
