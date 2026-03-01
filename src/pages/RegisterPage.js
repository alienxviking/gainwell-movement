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
import { User, Phone, MapPin, Mail, Lock, Eye, EyeOff, UserPlus, ArrowLeft } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';

// Move InputField outside to prevent keyboard closing on every character
const InputField = ({ icon: Icon, placeholder, value, onChangeText, secureTextEntry, rightIcon, onRightIconPress, ...props }) => (
    <View style={styles.inputContainer}>
        <Icon size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
        <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor={COLORS.textSecondary}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            {...props}
        />
        {rightIcon && (
            <TouchableOpacity onPress={onRightIconPress} style={styles.rightIcon}>
                {rightIcon}
            </TouchableOpacity>
        )}
    </View>
);

const RegisterPage = ({ navigation }) => {
    const { register } = useAuth();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const DOMAIN = '@gainwellindia.com';
    const [formData, setFormData] = useState({
        name: '',
        number: '',
        postingLoc: '',
        password: '',
        confirmPassword: '',
    });
    const [username, setUsername] = useState('');

    const handleUsernameChange = (text) => {
        const cleanText = text.replace(/@/g, '').toLowerCase();
        setUsername(cleanText);
    };

    const handleRegister = async () => {
        try {
            if (!formData.name || !username || !formData.number || !formData.password) {
                Alert.alert('Required Fields', 'Please fill in all details.');
                return;
            }
            if (formData.password !== formData.confirmPassword) {
                Alert.alert('Mismatch', 'Passwords do not match.');
                return;
            }
            if (formData.password.length < 6) {
                Alert.alert('Weak Password', 'Password should be at least 6 characters.');
                return;
            }

            setLoading(true);
            const fullEmail = `${username}${DOMAIN}`;
            await register({ ...formData, email: fullEmail });
            // Automatic login in AuthContext will trigger the app to move to Dashboard
        } catch (error) {
            Alert.alert('Registration Failed', error.message);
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
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <ArrowLeft size={24} color={COLORS.white} />
                </TouchableOpacity>

                <View style={styles.header}>
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>Join Gainwell Movement Register</Text>
                </View>

                <GlassCard style={styles.card}>
                    <InputField
                        icon={User}
                        placeholder="Full Name"
                        value={formData.name}
                        onChangeText={(text) => setFormData({ ...formData, name: text })}
                    />

                    <InputField
                        icon={Phone}
                        placeholder="Contact Number"
                        keyboardType="phone-pad"
                        value={formData.number}
                        onChangeText={(text) => setFormData({ ...formData, number: text })}
                    />

                    <InputField
                        icon={MapPin}
                        placeholder="Posting Location"
                        value={formData.postingLoc}
                        onChangeText={(text) => setFormData({ ...formData, postingLoc: text })}
                    />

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

                    <InputField
                        icon={Lock}
                        placeholder="Password"
                        secureTextEntry={!showPassword}
                        value={formData.password}
                        onChangeText={(text) => setFormData({ ...formData, password: text })}
                        rightIcon={showPassword ? <EyeOff size={20} color={COLORS.textSecondary} /> : <Eye size={20} color={COLORS.textSecondary} />}
                        onRightIconPress={() => setShowPassword(!showPassword)}
                    />

                    <InputField
                        icon={Lock}
                        placeholder="Confirm Password"
                        secureTextEntry={!showPassword}
                        value={formData.confirmPassword}
                        onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
                    />

                    <TouchableOpacity
                        style={[styles.button, loading && styles.buttonDisabled]}
                        onPress={handleRegister}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <>
                                <Text style={styles.buttonText}>Register Now</Text>
                                <UserPlus size={20} color={COLORS.white} />
                            </>
                        )}
                    </TouchableOpacity>

                    <View style={styles.footerLinks}>
                        <Text style={styles.footerText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.linkText}>Sign In</Text>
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
        paddingTop: 60,
    },
    backButton: {
        marginBottom: SPACING.lg,
    },
    header: {
        marginBottom: SPACING.xl,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.white,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.secondary,
        marginTop: 5,
    },
    card: {
        padding: 0,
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
        height: 50,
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
    footerLinks: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: SPACING.lg,
    },
    footerText: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    linkText: {
        color: COLORS.primary,
        fontWeight: '700',
        fontSize: 14,
    },
    domainSuffix: {
        color: COLORS.textSecondary,
        fontSize: 14,
        fontWeight: '600',
        paddingRight: 12,
        opacity: 0.7,
    },
});

export default RegisterPage;
