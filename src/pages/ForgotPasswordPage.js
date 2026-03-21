import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Alert,
    ActivityIndicator
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';
import { Mail, ShieldCheck, ArrowLeft } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';

const ForgotPasswordPage = ({ navigation }) => {
    const { resetPassword } = useAuth();
    const [loading, setLoading] = useState(false);
    const [username, setUsername] = useState('');

    const DOMAIN = '@gainwellindia.com';

    const handleUsernameChange = (text) => {
        const cleanText = text.replace(/@/g, '').toLowerCase();
        setUsername(cleanText);
    };

    const handleReset = async () => {
        if (!username) {
            Alert.alert('Required', 'Please enter your username to proceed.');
            return;
        }

        setLoading(true);
        const fullEmail = `${username}${DOMAIN}`;
        try {
            await resetPassword(fullEmail);
            Alert.alert(
                'Email Sent',
                'If an account with this email exists, a password reset instruction has been sent.',
                [{ text: 'OK', onPress: () => navigation.goBack() }]
            );
        } catch (error) {
            Alert.alert('Reset Failed', error.message || 'There was an issue processing your request.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft color={COLORS.white} size={24} />
                    <Text style={styles.backButtonText}>Back to Login</Text>
                </TouchableOpacity>

                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <ShieldCheck color={COLORS.secondary} size={60} strokeWidth={1.5} />
                    </View>
                    <Text style={styles.title}>Password Reset</Text>
                    <Text style={styles.subtitle}>Enter your details below</Text>
                </View>

                <GlassCard style={styles.card}>
                    <Text style={styles.cardTitle}>Find Your Account</Text>

                    <Text style={styles.instructionText}>
                        Enter your Gainwell username and we will send you a password reset link.
                    </Text>

                    <View style={styles.inputContainer}>
                        <Mail size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Username"
                            placeholderTextColor={COLORS.textSecondary}
                            autoCapitalize="none"
                            value={username}
                            onChangeText={handleUsernameChange}
                        />
                        <Text style={styles.domainSuffix}>{DOMAIN}</Text>
                    </View>

                    <TouchableOpacity
                        style={[styles.button, loading && styles.buttonDisabled]}
                        onPress={handleReset}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <Text style={styles.buttonText}>Send Reset Link</Text>
                        )}
                    </TouchableOpacity>
                </GlassCard>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary,
    },
    scrollContent: {
        flexGrow: 1,
        padding: SPACING.lg,
        justifyContent: 'center',
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: SPACING.lg,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        padding: 5,
        zIndex: 10,
    },
    backButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
    header: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
        marginTop: SPACING.xxl,
    },
    logoContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.white,
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.secondary,
        fontWeight: '500',
        marginTop: 4,
    },
    card: {
        padding: 0,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.xs,
        textAlign: 'center',
    },
    instructionText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SPACING.lg,
        lineHeight: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        borderRadius: SIZES.radius,
        marginBottom: SPACING.md,
        paddingHorizontal: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    inputIcon: {
        marginRight: SPACING.sm,
    },
    input: {
        flex: 1,
        height: 55,
        fontSize: 16,
        color: COLORS.text,
    },
    domainSuffix: {
        color: COLORS.textSecondary,
        fontSize: 14,
        fontWeight: '600',
        paddingRight: 12,
        opacity: 0.7,
    },
    button: {
        backgroundColor: COLORS.primary,
        height: 55,
        borderRadius: SIZES.radius,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        marginTop: SPACING.md,
    },
    buttonDisabled: {
        backgroundColor: COLORS.textSecondary,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
});

export default ForgotPasswordPage;
