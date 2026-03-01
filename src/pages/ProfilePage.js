import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    TextInput,
    ScrollView,
    Alert,
    ActivityIndicator
} from 'react-native';
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import {
    User,
    Phone,
    MapPin,
    Mail,
    LogOut,
    ShieldCheck,
    ChevronRight,
    Edit3,
    Check,
    X
} from 'lucide-react-native';

const ProfilePage = ({ navigation }) => {
    const { user, isAdmin, logout, updateProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [editData, setEditData] = useState({
        name: user?.name || '',
        number: user?.number || '',
        postingLoc: user?.posting_loc || user?.postingLoc || ''
    });

    if (!user) {
        return (
            <View style={[styles.container, styles.loadingCenter]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    const handleLogout = () => {
        Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Sign Out', onPress: logout, style: 'destructive' }
        ]);
    };

    const handleSave = async () => {
        if (!editData.name || !editData.number || !editData.postingLoc) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        try {
            setLoading(true);
            await updateProfile(editData);
            setIsEditing(false);
            Alert.alert('Success', 'Profile updated successfully');
        } catch (error) {
            Alert.alert('Error', 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const ProfileItem = ({ icon: Icon, label, value, field }) => (
        <View style={styles.profileItem}>
            <View style={styles.iconContainer}>
                <Icon size={20} color={COLORS.primary} />
            </View>
            <View style={styles.itemContent}>
                <Text style={styles.itemLabel}>{label}</Text>
                {isEditing && field ? (
                    <TextInput
                        style={styles.input}
                        value={editData[field]}
                        onChangeText={(text) => setEditData({ ...editData, [field]: text })}
                        placeholder={`Enter ${label}`}
                    />
                ) : (
                    <Text style={styles.itemValue}>{value}</Text>
                )}
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View style={styles.avatarContainer}>
                        <User size={50} color={COLORS.white} />
                    </View>
                    <Text style={styles.userName}>{user.name}</Text>
                    <View style={[styles.badge, isAdmin ? styles.adminBadge : styles.engineerBadge]}>
                        <Text style={styles.badgeText}>{isAdmin ? 'Administrator' : 'Engineer'}</Text>
                    </View>

                    {!isEditing ? (
                        <TouchableOpacity
                            style={styles.editFab}
                            onPress={() => setIsEditing(true)}
                        >
                            <Edit3 size={20} color={COLORS.primary} />
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.editActions}>
                            <TouchableOpacity
                                style={[styles.actionBtn, styles.cancelBtn]}
                                onPress={() => {
                                    setIsEditing(false);
                                    setEditData({
                                        name: user.name,
                                        number: user.number,
                                        postingLoc: user.posting_loc || user.postingLoc
                                    });
                                }}
                            >
                                <X size={20} color={COLORS.error} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.actionBtn, styles.saveBtn]}
                                onPress={handleSave}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator size="small" color={COLORS.success} />
                                ) : (
                                    <Check size={20} color={COLORS.success} />
                                )}
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                <View style={styles.content}>
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Employee Information</Text>
                        <ProfileItem icon={User} label="Full Name" value={user.name} field="name" />
                        <ProfileItem icon={Mail} label="Gainwell Email" value={user.email} />
                        <ProfileItem icon={Phone} label="Contact Number" value={user.number} field="number" />
                        <ProfileItem icon={MapPin} label="Posting Location" value={user.posting_loc || user.postingLoc} field="postingLoc" />
                    </View>

                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                        <LogOut size={20} color={COLORS.error} />
                        <Text style={styles.logoutText}>Sign Out</Text>
                        <ChevronRight size={20} color={COLORS.error} />
                    </TouchableOpacity>

                    <View style={styles.versionContainer}>
                        <Text style={styles.versionText}>App Version 1.1.0</Text>
                        <Text style={styles.versionText}>© 2026 Gainwell Commosales</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        flexGrow: 1,
    },
    header: {
        backgroundColor: COLORS.primary,
        padding: SPACING.xxl,
        alignItems: 'center',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        position: 'relative',
    },
    editFab: {
        position: 'absolute',
        top: 20,
        right: 20,
        backgroundColor: COLORS.white,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.medium,
    },
    editActions: {
        position: 'absolute',
        top: 20,
        right: 20,
        flexDirection: 'row',
        gap: 10,
    },
    actionBtn: {
        backgroundColor: COLORS.white,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.medium,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    userName: {
        fontSize: 24,
        fontWeight: '800',
        color: COLORS.white,
    },
    badge: {
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 15,
        marginTop: 10,
    },
    adminBadge: {
        backgroundColor: COLORS.secondary,
    },
    engineerBadge: {
        backgroundColor: '#3B82F6',
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary,
    },
    content: {
        flex: 1,
        padding: SPACING.lg,
        marginTop: -20,
    },
    section: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SPACING.md,
        ...SHADOWS.light,
        marginBottom: SPACING.lg,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
        paddingLeft: 5,
    },
    profileItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E0F2FE',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    itemContent: {
        flex: 1,
    },
    itemLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    itemValue: {
        fontSize: 15,
        color: COLORS.text,
        fontWeight: '700',
        marginTop: 2,
    },
    input: {
        fontSize: 15,
        color: COLORS.text,
        fontWeight: '700',
        paddingVertical: 4,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.primary,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        padding: SPACING.md,
        borderRadius: SIZES.radius,
        ...SHADOWS.light,
    },
    logoutText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.error,
        marginLeft: 15,
    },
    versionContainer: {
        marginTop: SPACING.xxl,
        alignItems: 'center',
        paddingBottom: SPACING.xxl,
    },
    versionText: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    loadingCenter: {
        justifyContent: 'center',
        alignItems: 'center',
    }
});

export default ProfilePage;
