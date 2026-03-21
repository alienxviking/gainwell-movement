import CustomAlert from '../components/CustomAlert';
import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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
    ActivityIndicator,
    Image
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { ShieldCheck, Zap, Eye, EyeOff, ArrowLeft } from 'lucide-react-native';

const RegisterPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();

    const handleRegister = async () => {
        if (!name || !email || !password) {
            CustomAlert.alert('Error', 'Please fill all fields');
            return;
        }

        try {
            setLoading(true);
            const formattedEmail = email.toLowerCase().trim();
            const registerEmail = formattedEmail.includes('@') ? formattedEmail : `${formattedEmail}@gainwellindia.com`;

            await register(registerEmail, password, name);
            CustomAlert.alert(
                'Registration Successful',
                'Your account has been created successfully.',
                [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
            );
        } catch (error) {
            console.error('RegisterPage: Register error:', error);
            CustomAlert.alert('Registration Failed', error.message || 'An error occurred during registration.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backButton, { top: Math.max(insets.top + spacing.lg, 60), left: spacing.lg, backgroundColor: colors.surface, ...shadows.light }]} activeOpacity={0.7}>
                <ArrowLeft color={colors.text} size={24} />
            </TouchableOpacity>

            <ScrollView contentContainerStyle={[styles.scrollContent, { paddingHorizontal: spacing.xl }]} showsVerticalScrollIndicator={false}>

                <View style={[styles.header, { marginBottom: spacing.xl }]}>
                    <Image
                        source={require('../../assets/logo.png')}
                        style={[styles.logoImage, { marginBottom: spacing.md }]}
                        resizeMode="contain"
                    />
                    <Text style={[styles.title, { color: colors.text }]}>Create Account</Text>

                    <View style={styles.inlineLinkRow}>
                        <Text style={[styles.inlineText, { color: colors.textSecondary }]}>Already registered? / </Text>
                        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.6}>
                            <Text style={[styles.inlineLink, { color: colors.text }]}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formSection}>
                    <View style={[styles.inputContainer, isDark ? { backgroundColor: colors.inputBackground } : styles.inputActive]}>
                        <TextInput
                            style={[styles.input, isDark ? { color: colors.text } : styles.inputTextActive]}
                            placeholder="Full Name"
                            placeholderTextColor={isDark ? colors.textSecondary : "#8C6F3B"}
                            value={name}
                            onChangeText={setName}
                            editable={!loading}
                        />
                        <View style={[styles.badge, { backgroundColor: isDark ? colors.surface : colors.white }]}>
                            <Zap size={14} color={isDark ? colors.primary : "#523B13"} fill={isDark ? colors.primary : "#523B13"} />
                        </View>
                    </View>
 
                    <View style={[styles.inputContainer, { backgroundColor: colors.inputBackground }]}>
                        <TextInput
                            style={[styles.input, { color: colors.text }]}
                            placeholder="Username"
                            placeholderTextColor={colors.textSecondary}
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address"
                            editable={!loading}
                        />
                        <Text style={[styles.suffixText, { color: colors.textSecondary }]}>@gainwellindia.com</Text>
                    </View>

                    <View style={[styles.inputContainer, { backgroundColor: colors.inputBackground, marginBottom: spacing.xl }]}>
                        <TextInput
                            style={[styles.input, { color: colors.text }]}
                            placeholder="Password"
                            placeholderTextColor={colors.textSecondary}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                            editable={!loading}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                            {showPassword ? <EyeOff size={20} color={colors.textSecondary} /> : <Eye size={20} color={colors.textSecondary} />}
                        </TouchableOpacity>
                    </View>
 
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: colors.primary }, loading && styles.buttonDisabled]}
                        onPress={handleRegister}
                        disabled={loading}
                        activeOpacity={0.8}
                    >
                        {loading ? (
                            <ActivityIndicator color={colors.white} />
                        ) : (
                            <Text style={[styles.buttonText, { color: colors.white }]}>Register</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    backButton: {
        position: 'absolute',
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingVertical: 60,
    },
    header: {
        alignItems: 'flex-start',
    },
    logoImage: {
        width: 80,
        height: 80,
    },
    title: {
        fontSize: 34,
        fontWeight: '900',
        letterSpacing: -1,
        lineHeight: 40,
        marginBottom: 20,
    },
    inlineLinkRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    inlineText: {
        fontSize: 15,
        fontWeight: '500',
    },
    inlineLink: {
        fontSize: 15,
        fontWeight: '800',
    },
    formSection: {
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 100,
        marginBottom: 20,
        paddingHorizontal: 24,
        height: 64,
    },
    inputActive: {
        backgroundColor: '#FDE68A',
    },
    inputInactive: {
        backgroundColor: '#F4F4F5',
    },
    input: {
        flex: 1,
        height: 64,
        fontSize: 16,
        fontWeight: '600',
    },
    inputTextActive: {
        color: '#523B13',
    },
    suffixText: {
        fontSize: 15,
        fontWeight: '600',
        paddingHorizontal: 8,
    },
    badge: {
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },
    eyeIcon: {
        padding: 5,
    },
    button: {
        height: 64,
        borderRadius: 100,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
    },
    buttonDisabled: {
        opacity: 0.7,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: '700',
    },
});

export default RegisterPage;
