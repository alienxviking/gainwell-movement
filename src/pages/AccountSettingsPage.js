import CustomAlert from '../components/CustomAlert';
import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    TextInput,
    Alert,
    ActivityIndicator
} from 'react-native';
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import {
    ArrowLeft,
    User,
    Lock,
    Phone,
    MapPin,
    Save
} from 'lucide-react-native';

const AccountSettingsPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { user, updateProfile } = useAuth();
    
    const [name, setName] = useState(user?.name || '');
    const [number, setNumber] = useState(user?.number || '');
    const [postingLoc, setPostingLoc] = useState(user?.posting_loc || user?.postingLoc || '');
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        if (!name || !number || !postingLoc) {
            CustomAlert.alert('Error', 'Please fill all fields');
            return;
        }

        try {
            setLoading(true);
            await updateProfile({ name, number, postingLoc });
            CustomAlert.alert('Success', 'Account details updated!');
        } catch (error) {
            CustomAlert.alert('Error', 'Failed to update account.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={[styles.topBar, { paddingTop: Math.max(insets.top + 10, 40) }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtnWrapper}>
                    <ArrowLeft size={20} color={COLORS.primary} strokeWidth={2.5} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Account Settings</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                <Text style={styles.sectionHeader}>Personal Information</Text>
                <View style={styles.formCard}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Full Name</Text>
                        <View style={styles.inputWrapper}>
                            <User size={18} color={COLORS.textSecondary} />
                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                                placeholder="Your Name"
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Contact Number</Text>
                        <View style={styles.inputWrapper}>
                            <Phone size={18} color={COLORS.textSecondary} />
                            <TextInput
                                style={styles.input}
                                value={number}
                                onChangeText={setNumber}
                                placeholder="Phone Number"
                                keyboardType="phone-pad"
                            />
                        </View>
                    </View>

                    <View style={[styles.inputGroup, { marginBottom: 0 }]}>
                        <Text style={styles.label}>Posting Location</Text>
                        <View style={styles.inputWrapper}>
                            <MapPin size={18} color={COLORS.textSecondary} />
                            <TextInput
                                style={styles.input}
                                value={postingLoc}
                                onChangeText={setPostingLoc}
                                placeholder="Location"
                            />
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
                    {loading ? <ActivityIndicator color="#fff" /> : (
                        <>
                            <Save size={20} color={COLORS.white} />
                            <Text style={styles.saveButtonText}>Save Changes</Text>
                        </>
                    )}
                </TouchableOpacity>

                <Text style={styles.sectionHeader}>Security</Text>
                <View style={[styles.formCard, { paddingVertical: SPACING.md }]}>
                    <TouchableOpacity style={styles.pwdButton} onPress={() => CustomAlert.alert('Notice', 'Password change functionality coming soon.')}>
                        <View style={styles.pwdLeft}>
                            <View style={styles.lockBg}>
                                <Lock size={18} color="#EF4444" />
                            </View>
                            <Text style={styles.pwdText}>Change Password</Text>
                        </View>
                    </TouchableOpacity>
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
    formCard: {
        backgroundColor: COLORS.white,
        borderRadius: 24,
        padding: SPACING.lg,
        ...SHADOWS.light,
        elevation: 2,
    },
    inputGroup: {
        marginBottom: SPACING.lg,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F4F4F5',
        borderRadius: 100, // Pill
        paddingHorizontal: 20,
        height: 56,
        gap: 12,
    },
    input: {
        flex: 1,
        height: 56,
        fontSize: 16,
        color: '#18181B',
        fontWeight: '600',
    },
    saveButton: {
        backgroundColor: '#0F172A', // Deep Indigo
        flexDirection: 'row',
        height: 60,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: SPACING.xl,
        gap: 10,
        ...SHADOWS.medium,
    },
    saveButtonText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
    pwdButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    pwdLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    lockBg: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#FEE2E2',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pwdText: {
        fontSize: 16,
        color: '#EF4444',
        fontWeight: '600',
    }
});

export default AccountSettingsPage;
