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
import { ShieldCheck, Zap } from 'lucide-react-native';

const CompleteProfilePage = ({ navigation }) => {
    const { user, updateProfile } = useAuth();
    const [number, setNumber] = useState(user?.number || '');
    const [postingLoc, setPostingLoc] = useState(user?.posting_loc || user?.postingLoc || '');
    const [loading, setLoading] = useState(false);

    const handleComplete = async () => {
        if (!number || !postingLoc) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }

        try {
            setLoading(true);
            await updateProfile({ name: user?.name, number, postingLoc });
            // Profile is complete! Global state updates and App.js stack will redirect automatically
        } catch (error) {
            console.error('CompleteProfilePage: error:', error);
            Alert.alert('Error', error.message || 'Failed to complete profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                <View style={styles.topIcon}>
                    <View style={styles.halfMoon}>
                        <ShieldCheck color={COLORS.primary} size={32} strokeWidth={2.5} />
                    </View>
                </View>

                <View style={styles.header}>
                    <Text style={styles.welcomeText}>Hey,{"\n"}Complete Setup.</Text>
                    
                    <View style={styles.inlineLinkRow}>
                        <Text style={styles.inlineText}>Just a few more details</Text>
                    </View>
                </View>

                <View style={styles.formSection}>
                    <View style={[styles.inputContainer, styles.inputActive]}>
                        <TextInput
                            style={[styles.input, styles.inputTextActive]}
                            placeholder="Contact Number"
                            placeholderTextColor="#8C6F3B"
                            value={number}
                            onChangeText={setNumber}
                            keyboardType="phone-pad"
                            editable={!loading}
                        />
                        <View style={styles.badge}>
                            <Zap size={14} color="#523B13" fill="#523B13" />
                        </View>
                    </View>

                    <View style={[styles.inputContainer, styles.inputInactive, { marginBottom: SPACING.xl }]}>
                        <TextInput
                            style={styles.input}
                            placeholder="Posting Location"
                            placeholderTextColor="#A1A1AA"
                            value={postingLoc}
                            onChangeText={setPostingLoc}
                            editable={!loading}
                        />
                    </View>

                    <TouchableOpacity 
                        style={[styles.button, loading && styles.buttonDisabled]} 
                        onPress={handleComplete}
                        disabled={loading}
                        activeOpacity={0.8}
                    >
                        {loading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <Text style={styles.buttonText}>Finish Setup</Text>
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
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 32,
        justifyContent: 'center',
        paddingVertical: 60,
    },
    topIcon: {
        marginBottom: 40,
    },
    halfMoon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F4F4F5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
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
        color: '#18181B',
        fontWeight: '600',
    },
    inputTextActive: {
        color: '#523B13',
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
        backgroundColor: '#9F1239',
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

export default CompleteProfilePage;
