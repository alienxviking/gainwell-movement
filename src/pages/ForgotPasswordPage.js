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
import { Zap, ArrowLeft } from 'lucide-react-native';

const ForgotPasswordPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const { resetPassword } = useAuth();

    const handleReset = async () => {
        if (!email) {
            CustomAlert.alert('Error', 'Please enter your username');
            return;
        }

        try {
            setLoading(true);
            const formattedEmail = email.toLowerCase().trim();
            const resetEmail = formattedEmail.includes('@') ? formattedEmail : `${formattedEmail}@gainwellindia.com`;
            
            await resetPassword(resetEmail);
            CustomAlert.alert(
                'Check Your Email',
                'A password reset link has been sent to your email address.',
                [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
            );
        } catch (error) {
            console.error('ForgotPasswordPage: error:', error);
            CustomAlert.alert('Reset Failed', error.message || 'Failed to send reset email.');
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
                    <Text style={[styles.title, { color: colors.text }]}>Reset Password</Text>
                </View>

                <View style={[styles.headerTextContainer, { marginBottom: spacing.xl }]}>
                    <Text style={[styles.welcomeText, { color: colors.text }]}>Hey,{"\n"}Reset Now.</Text>
                    
                    <View style={styles.inlineLinkRow}>
                        <Text style={[styles.inlineText, { color: colors.textSecondary }]}>Remembered it? / </Text>
                        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.6}>
                            <Text style={[styles.inlineLink, { color: colors.text }]}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formSection}>
                    <View style={[styles.inputContainer, isDark ? { backgroundColor: colors.inputBackground } : styles.inputActive, { marginBottom: spacing.xl }]}>
                        <TextInput
                            style={[styles.input, isDark ? { color: colors.text } : styles.inputTextActive]}
                            placeholder="Username"
                            placeholderTextColor={isDark ? colors.textSecondary : "#8C6F3B"}
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address"
                            editable={!loading}
                        />
                        <Text style={[styles.suffixText, { color: isDark ? colors.textSecondary : '#8C6F3B' }]}>@gainwellindia.com</Text>
                        <View style={[styles.badge, { backgroundColor: isDark ? colors.surface : colors.white }]}>
                            <Zap size={14} color={isDark ? colors.primary : "#523B13"} fill={isDark ? colors.primary : "#523B13"} />
                        </View>
                    </View>
 
                    <TouchableOpacity 
                        style={[styles.button, { backgroundColor: colors.primary }, (!email || loading) && styles.buttonDisabled]} 
                        onPress={handleReset}
                        disabled={!email || loading}
                        activeOpacity={0.8}
                    >
                        {loading ? (
                            <ActivityIndicator color={colors.white} />
                        ) : (
                            <Text style={[styles.buttonText, { color: colors.white }]}>Send Reset Link</Text>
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
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 20,
    },
    headerTextContainer: {
        marginBottom: 40,
    },
    welcomeText: {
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

export default ForgotPasswordPage;
