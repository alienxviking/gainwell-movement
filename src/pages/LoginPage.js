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
import { Zap, Eye, EyeOff, ArrowLeft } from 'lucide-react-native';

const LoginPage = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleLogin = async () => {
        if (!email || !password) {
            CustomAlert.alert('Error', 'Please enter email and password');
            return;
        }

        try {
            setLoading(true);
            const formattedEmail = email.toLowerCase().trim();
            const loginEmail = formattedEmail.includes('@') ? formattedEmail : `${formattedEmail}@gainwellindia.com`;
            
            await login(loginEmail, password);
        } catch (error) {
            console.error('LoginPage: Login error:', error);
            CustomAlert.alert('Login Failed', error.message || 'Please check your credentials and try again.');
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
                    <Text style={styles.title}>Welcome Back</Text>
                    <Text style={styles.welcomeText}>Hey,{"\n"}Login Now.</Text>
                    
                    <View style={styles.inlineLinkRow}>
                        <Text style={styles.inlineText}>If you are new / </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')} activeOpacity={0.6}>
                            <Text style={styles.inlineLink}>Create New</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.formSection}>
                    <View style={[styles.inputContainer, styles.inputActive]}>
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

                    <View style={[styles.inputContainer, styles.inputInactive]}>
                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor="#A1A1AA"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                            editable={!loading}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                            {showPassword ? <EyeOff size={20} color="#A1A1AA" /> : <Eye size={20} color="#A1A1AA" />}
                        </TouchableOpacity>
                    </View>

                    <View style={[styles.inlineLinkRow, { marginBottom: SPACING.xl }]}>
                        <Text style={styles.inlineText}>Forgot Passcode? / </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')} activeOpacity={0.6}>
                            <Text style={styles.inlineLink}>Reset</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity 
                        style={[styles.button, loading && styles.buttonDisabled]} 
                        onPress={handleLogin}
                        disabled={loading}
                        activeOpacity={0.8}
                    >
                        {loading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <Text style={styles.buttonText}>Login</Text>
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
        justifyContent: 'center', // Vertically centers the whole form!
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
        marginBottom: SPACING.sm,
    },
    welcomeText: {
        fontSize: 34,
        fontWeight: '900',
        color: '#18181B', // Almost black for stark contrast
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
        color: '#A1A1AA', // Gray 400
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
        borderRadius: 100, // Perfect Pill
        marginBottom: 20,
        paddingHorizontal: 24,
        height: 64, // Large, luxurious height
    },
    inputActive: {
        backgroundColor: '#FDE68A', // Soft yellow
    },
    inputInactive: {
        backgroundColor: '#F4F4F5', // Soft gray
    },
    input: {
        flex: 1,
        height: 64,
        fontSize: 16,
        color: '#18181B',
        fontWeight: '600',
    },
    inputTextActive: {
        color: '#523B13', // Deep brown/black for contrast on yellow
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
    eyeIcon: {
        padding: 5,
    },
    button: {
        backgroundColor: '#0F172A', // Deep Indigo from Mockup
        height: 64,
        borderRadius: 100, // Perfect Pill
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

export default LoginPage;
