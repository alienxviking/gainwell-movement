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
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';
import { Zap, ArrowLeft } from 'lucide-react-native';

const ForgotPasswordPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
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
            style={styles.container}
        >
            <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backButton, { top: Math.max(insets.top + SPACING.lg, 60), left: SPACING.lg }]} activeOpacity={0.7}>
                <ArrowLeft color="#18181B" size={24} />
            </TouchableOpacity>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                <View style={styles.header}>
                    <Image 
                        source={require('../../assets/logo.png')} 
                        style={styles.logoImage} 
                        resizeMode="contain" 
                    />
                    <Text style={styles.title}>Reset Password</Text>
                </View>

                <View style={styles.headerTextContainer}>
                    <Text style={styles.welcomeText}>Hey,{"\n"}Reset Now.</Text>
                    
                    <View style={styles.inlineLinkRow}>
                        <Text style={styles.inlineText}>Remembered it? / </Text>
                        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.6}>
                            <Text style={styles.inlineLink}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formSection}>
                    <View style={[styles.inputContainer, styles.inputActive, { marginBottom: SPACING.xl }]}>
                        <TextInput
                            style={[styles.input, styles.inputTextActive]}
                            placeholder="Username"
                            placeholderTextColor="#8C6F3B"
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address"
                            editable={!loading}
                        />
                        <Text style={styles.suffixText}>@gainwellindia.com</Text>
                        <View style={styles.badge}>
                            <Zap size={14} color="#523B13" fill="#523B13" />
                        </View>
                    </View>

                    <TouchableOpacity 
                        style={[styles.button, (!email || loading) && styles.buttonDisabled]} 
                        onPress={handleReset}
                        disabled={!email || loading}
                        activeOpacity={0.8}
                    >
                        {loading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <Text style={styles.buttonText}>Send Reset Link</Text>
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
        backgroundColor: COLORS.white,
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: 32,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.light,
        zIndex: 10,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 32,
        justifyContent: 'center',
        paddingVertical: 60,
    },
    header: {
        alignItems: 'flex-start',
        marginBottom: SPACING.xl,
    },
    logoImage: {
        width: 80,
        height: 80,
        marginBottom: SPACING.md,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#18181B',
        marginBottom: 20,
    },
    headerTextContainer: {
        marginBottom: 40,
    },
    welcomeText: {
        fontSize: 34,
        fontWeight: '900',
        color: '#18181B',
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
        color: '#A1A1AA',
        fontWeight: '500',
    },
    inlineLink: {
        fontSize: 15,
        color: '#18181B',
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
        color: '#18181B',
        fontWeight: '600',
    },
    inputTextActive: {
        color: '#523B13',
    },
    suffixText: {
        fontSize: 15,
        color: '#8C6F3B',
        fontWeight: '600',
        paddingHorizontal: 8,
    },
    badge: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },
    button: {
        backgroundColor: '#0F172A', // Deep Indigo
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
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
});

export default ForgotPasswordPage;
