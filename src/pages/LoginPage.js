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
import { LogIn, Mail, Lock, Eye, EyeOff, ShieldCheck, UserCheck, ShieldAlert } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';

const LoginPage = ({ navigation }) => {
    const { login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loginMode, setLoginMode] = useState('Normal');
    const [selection, setSelection] = useState(null);

    const DOMAIN = '@gainwellindia.com';

    const handleUsernameChange = (text) => {
        // Remove any @ signs if user tries to type them
        const cleanText = text.replace(/@/g, '').toLowerCase();
        setUsername(cleanText);
    };

    const handleLogin = async () => {
        try {
            if (!username || !password) {
                Alert.alert('Required Fields', 'Please enter your username and password.');
                return;
            }
            setLoading(true);
            const fullEmail = `${username}${DOMAIN}`;
            console.log('LoginPage: Attempting login for:', fullEmail);
            await login(fullEmail, password);
            console.log('LoginPage: Login function call completed');
        } catch (error) {
            console.error('LoginPage: Login error:', error);
            Alert.alert('Login Failed', error.message);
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
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <ShieldCheck color={COLORS.secondary} size={60} strokeWidth={1.5} />
                    </View>
                    <Text style={styles.title}>Gainwell</Text>
                    <Text style={styles.subtitle}>Movement Register</Text>
                </View>

                <GlassCard style={styles.card}>
                    <Text style={styles.cardTitle}>Sign In</Text>

                    <View style={styles.modeSelector}>
                        <TouchableOpacity
                            style={[styles.modeButton, loginMode === 'Normal' && styles.modeButtonActive]}
                            onPress={() => setLoginMode('Normal')}
                        >
                            <UserCheck size={18} color={loginMode === 'Normal' ? COLORS.white : COLORS.textSecondary} />
                            <Text style={[styles.modeButtonText, loginMode === 'Normal' && styles.modeButtonTextActive]}>Engineer</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.modeButton, loginMode === 'Admin' && styles.modeButtonActive]}
                            onPress={() => setLoginMode('Admin')}
                        >
                            <ShieldAlert size={18} color={loginMode === 'Admin' ? COLORS.white : COLORS.textSecondary} />
                            <Text style={[styles.modeButtonText, loginMode === 'Admin' && styles.modeButtonTextActive]}>Admin</Text>
                        </TouchableOpacity>
                    </View>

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

                    <View style={styles.inputContainer}>
                        <Lock size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor={COLORS.textSecondary}
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.rightIcon}>
                            {showPassword ? <EyeOff size={20} color={COLORS.textSecondary} /> : <Eye size={20} color={COLORS.textSecondary} />}
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={[styles.button, loading && styles.buttonDisabled]}
                        onPress={handleLogin}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <>
                                <Text style={styles.buttonText}>Sign In</Text>
                                <LogIn size={20} color={COLORS.white} />
                            </>
                        )}
                    </TouchableOpacity>

                    <View style={styles.footerLinks}>
                        <Text style={styles.footerText}>New here? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={styles.linkText}>Create Account</Text>
                        </TouchableOpacity>
                    </View>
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
    header: {
        alignItems: 'center',
        marginBottom: SPACING.xxl,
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
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.white,
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 18,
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
        marginBottom: SPACING.md,
        textAlign: 'center',
    },
    modeSelector: {
        flexDirection: 'row',
        backgroundColor: COLORS.background,
        borderRadius: SIZES.radius,
        padding: 4,
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    modeButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: SIZES.radius - 2,
        gap: 6,
    },
    modeButtonActive: {
        backgroundColor: COLORS.primary,
        ...SHADOWS.light,
    },
    modeButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    modeButtonTextActive: {
        color: COLORS.white,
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
    rightIcon: {
        padding: 10,
    },
    button: {
        backgroundColor: COLORS.primary,
        height: 55,
        borderRadius: SIZES.radius,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        marginTop: SPACING.sm,
    },
    buttonDisabled: {
        backgroundColor: COLORS.textSecondary,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
    footerLinks: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: SPACING.lg,
    },
    footerText: {
        color: COLORS.textSecondary,
        fontSize: 15,
    },
    footerTextBottom: {
        textAlign: 'center',
        color: 'rgba(255, 255, 255, 0.6)',
        marginTop: SPACING.xxl,
        fontSize: 12,
    },
    linkText: {
        color: COLORS.primary,
        fontWeight: '700',
        fontSize: 15,
    },
    domainSuffix: {
        color: COLORS.textSecondary,
        fontSize: 14,
        fontWeight: '600',
        paddingRight: 12,
        opacity: 0.7,
    },
});

export default LoginPage;
