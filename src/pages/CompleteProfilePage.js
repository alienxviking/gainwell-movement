import CustomAlert from '../components/CustomAlert';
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
    ActivityIndicator,
    Image
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Zap } from 'lucide-react-native';

const CompleteProfilePage = ({ navigation }) => {
    const { user, updateProfile } = useAuth();
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
    const [number, setNumber] = useState(user?.number || '');
    const [postingLoc, setPostingLoc] = useState(user?.posting_loc || user?.postingLoc || '');
    const [loading, setLoading] = useState(false);

    const handleComplete = async () => {
        if (!number || !postingLoc) {
            CustomAlert.alert('Error', 'Please fill all fields');
            return;
        }

        try {
            setLoading(true);
            await updateProfile({ name: user?.name, number, postingLoc });
            // Profile is complete! Global state updates and App.js stack will redirect automatically
        } catch (error) {
            console.error('CompleteProfilePage: error:', error);
            CustomAlert.alert('Error', error.message || 'Failed to complete profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                <View style={[styles.header, { marginBottom: spacing.xl }]}>
                    <Image 
                        source={require('../../assets/logo.png')} 
                        style={styles.logoImage} 
                        resizeMode="contain" 
                    />
                    <Text style={[styles.welcomeText, { color: colors.text }]}>Hey,{"\n"}Complete Setup.</Text>
                    
                    <View style={styles.inlineLinkRow}>
                        <Text style={[styles.inlineText, { color: colors.textSecondary }]}>Just a few more details</Text>
                    </View>
                </View>

                <View style={styles.formSection}>
                    <View style={[
                        styles.inputContainer, 
                        { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.15)' : '#FDE68A' }
                    ]}>
                        <TextInput
                            style={[styles.input, { color: isDark ? colors.text : '#523B13' }]}
                            placeholder="Contact Number"
                            placeholderTextColor={isDark ? colors.textSecondary : "#8C6F3B"}
                            value={number}
                            onChangeText={setNumber}
                            keyboardType="phone-pad"
                            editable={!loading}
                        />
                        <View style={[styles.badge, { backgroundColor: colors.surface }]}>
                            <Zap size={14} color={isDark ? colors.primary : "#523B13"} fill={isDark ? colors.primary : "#523B13"} />
                        </View>
                    </View>

                    <View style={[styles.inputContainer, { backgroundColor: colors.inputBackground, marginBottom: spacing.xl }]}>
                        <TextInput
                            style={[styles.input, { color: colors.text }]}
                            placeholder="Posting Location"
                            placeholderTextColor={colors.textSecondary}
                            value={postingLoc}
                            onChangeText={setPostingLoc}
                            editable={!loading}
                        />
                    </View>

                    <TouchableOpacity 
                        style={[styles.button, { backgroundColor: colors.primary }, loading && styles.buttonDisabled]} 
                        onPress={handleComplete}
                        disabled={loading}
                        activeOpacity={0.8}
                    >
                        {loading ? (
                            <ActivityIndicator color={colors.white} />
                        ) : (
                            <Text style={[styles.buttonText, { color: colors.white }]}>Finish Setup</Text>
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
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 32,
        justifyContent: 'center',
        paddingVertical: 60,
    },
    header: {
        alignItems: 'flex-start',
    },
    logoImage: {
        width: 80,
        height: 80,
        marginBottom: 16,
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
    input: {
        flex: 1,
        height: 64,
        fontSize: 16,
        fontWeight: '600',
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

export default CompleteProfilePage;
