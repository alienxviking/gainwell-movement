import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { COLORS, SHADOWS } from '../constants/theme';
import { ShieldCheck, ArrowRight } from 'lucide-react-native';

const LandingPage = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                <View style={styles.topIcon}>
                    <View style={styles.halfMoon}>
                        <ShieldCheck color={COLORS.primary} size={32} strokeWidth={2.5} />
                    </View>
                </View>

                <View style={styles.header}>
                    <Text style={styles.welcomeText}>Gainwell,{"\n"}Movement.</Text>
                    
                    <View style={styles.inlineLinkRow}>
                        <Text style={styles.inlineText}>A premium field engineer activity tracking solution</Text>
                    </View>
                </View>

                <View style={styles.formSection}>
                    <TouchableOpacity 
                        style={styles.button} 
                        onPress={() => navigation.navigate('Login')}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.buttonText}>Get Started</Text>
                        <ArrowRight size={20} color={COLORS.white} style={{ marginLeft: 10 }} />
                    </TouchableOpacity>
                </View>
                
            </ScrollView>
        </SafeAreaView>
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
        justifyContent: 'center', // Vertically centers the whole form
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
        marginBottom: 60,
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
        lineHeight: 22,
    },
    formSection: {
        width: '100%',
    },
    button: {
        backgroundColor: '#9F1239', // The premium dark red from the mockup
        height: 64,
        borderRadius: 100, // Perfect Pill
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.medium,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
});

export default LandingPage;
