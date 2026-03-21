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
import { useTheme } from '../context/ThemeContext';
import { ArrowLeft, Bell, Volume2, Mail } from 'lucide-react-native';

const NotificationSettingsPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
    const [pushEnabled, setPushEnabled] = useState(true);
    const [soundsEnabled, setSoundsEnabled] = useState(true);
    const [emailEnabled, setEmailEnabled] = useState(false);

    const SettingRow = ({ icon: Icon, label, value, onToggle, iconColor, iconBg }) => (
        <View style={styles.settingRow}>
            <View style={styles.leftGroup}>
                <View style={[styles.iconWrapper, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : iconBg }]}>
                    <Icon size={18} color={isDark ? colors.text : iconColor} />
                </View>
                <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
            </View>
            <Switch
                trackColor={{ false: isDark ? colors.inputBackground : '#E4E4E7', true: colors.primary }}
                thumbColor={value ? '#ffffff' : '#f4f3f4'}
                ios_backgroundColor={isDark ? colors.inputBackground : "#E4E4E7"}
                onValueChange={onToggle}
                value={value}
            />
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={[styles.topBar, { 
                paddingTop: Math.max(insets.top + 10, 40),
                backgroundColor: colors.background
            }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backBtnWrapper, { backgroundColor: colors.surface, ...shadows.light }]}>
                    <ArrowLeft size={20} color={colors.primary} strokeWidth={2.5} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Notifications</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={[styles.scrollContent, { paddingHorizontal: spacing.lg }]} showsVerticalScrollIndicator={false}>
                
                <Text style={[styles.sectionHeader, { color: colors.textSecondary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>Alert Preferences</Text>
                <View style={[styles.cardGroup, { backgroundColor: colors.surface, ...shadows.light }]}>
                    <SettingRow 
                        icon={Bell} label="Push Notifications" value={pushEnabled} onToggle={setPushEnabled}
                        iconColor="#3B82F6" iconBg="#DBEAFE"
                    />
                    <View style={[styles.divider, { backgroundColor: colors.inputBackground }]} />
                    <SettingRow 
                        icon={Volume2} label="Notification Sounds" value={soundsEnabled} onToggle={setSoundsEnabled}
                        iconColor="#F59E0B" iconBg="#FEF3C7"
                    />
                    <View style={[styles.divider, { backgroundColor: colors.inputBackground }]} />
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
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 40,
    },
    backBtnWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    scrollContent: {
        paddingBottom: 60,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: '800',
        marginLeft: 4,
    },
    cardGroup: {
        borderRadius: 24,
        paddingVertical: 8,
        elevation: 2,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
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
        fontWeight: '600',
    },
    divider: {
        height: 1,
        marginLeft: 66,
    }
});

export default NotificationSettingsPage;
