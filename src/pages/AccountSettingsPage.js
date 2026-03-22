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
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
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
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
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
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={[styles.topBar, { paddingTop: Math.max(insets.top + 10, 40) }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backBtnWrapper, { backgroundColor: colors.surface, ...shadows.light }]}>
                    <ArrowLeft size={20} color={colors.primary} strokeWidth={2.5} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Account Settings</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>Personal Information</Text>
                <View style={[styles.formCard, { backgroundColor: colors.surface, ...shadows.light }]}>
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: colors.textSecondary }]}>Full Name</Text>
                        <View style={[styles.inputWrapper, { backgroundColor: colors.inputBackground }]}>
                            <User size={18} color={colors.textSecondary} />
                            <TextInput
                                style={[styles.input, { color: colors.text }]}
                                value={name}
                                onChangeText={setName}
                                placeholder="Your Name"
                                placeholderTextColor={colors.textSecondary}
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroupWithMargin}>
                        <Text style={[styles.label, { color: colors.textSecondary }]}>Contact Number</Text>
                        <View style={[styles.inputWrapper, { backgroundColor: colors.inputBackground }]}>
                            <Phone size={18} color={colors.textSecondary} />
                            <TextInput
                                style={[styles.input, { color: colors.text }]}
                                value={number}
                                onChangeText={setNumber}
                                placeholder="Phone Number"
                                placeholderTextColor={colors.textSecondary}
                                keyboardType="phone-pad"
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroupWithMargin}>
                        <Text style={[styles.label, { color: colors.textSecondary }]}>Posting Location</Text>
                        <View style={[styles.inputWrapper, { backgroundColor: colors.inputBackground }]}>
                            <MapPin size={18} color={colors.textSecondary} />
                            <TextInput
                                style={[styles.input, { color: colors.text }]}
                                value={postingLoc}
                                onChangeText={setPostingLoc}
                                placeholder="Location"
                                placeholderTextColor={colors.textSecondary}
                            />
                        </View>
                    </View>
                </View>

                <TouchableOpacity 
                    style={[styles.saveButton, { backgroundColor: colors.primary, ...shadows.medium }]} 
                    onPress={handleSave} 
                    disabled={loading}
                >
                    {loading ? <ActivityIndicator color="#fff" /> : (
                        <>
                            <Save size={20} color={colors.white} />
                            <Text style={[styles.saveButtonText, { color: colors.white }]}>Save Changes</Text>
                        </>
                    )}
                </TouchableOpacity>

                <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>Security</Text>
                <View style={[styles.formCard, { backgroundColor: colors.surface, ...shadows.light }]}>
                    <TouchableOpacity style={styles.pwdButton} onPress={() => CustomAlert.alert('Notice', 'Password change functionality coming soon.')}>
                        <View style={styles.pwdLeft}>
                            <View style={[styles.lockBg, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : '#FEE2E2' }]}>
                                <Lock size={18} color="#EF4444" />
                            </View>
                            <Text style={[styles.pwdText, { color: '#EF4444' }]}>Change Password</Text>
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
        paddingHorizontal: 20,
        paddingBottom: 60,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: '800',
        marginLeft: 4,
        marginTop: 32,
        marginBottom: 8,
    },
    formCard: {
        borderRadius: 24,
        padding: 24,
        marginTop: 12,
        elevation: 2,
    },
    inputGroup: {
    },
    inputGroupWithMargin: {
        marginTop: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 100, 
        paddingHorizontal: 20,
        height: 56,
        gap: 12,
    },
    input: {
        flex: 1,
        height: 56,
        fontSize: 16,
        fontWeight: '600',
    },
    saveButton: {
        flexDirection: 'row',
        height: 60,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        marginVertical: 32,
    },
    saveButtonText: {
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
        justifyContent: 'center',
        alignItems: 'center',
    },
    pwdText: {
        fontSize: 16,
        fontWeight: '600',
    }
});

export default AccountSettingsPage;
