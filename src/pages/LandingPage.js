import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
    StyleSheet, 
    View, 
    Text, 
    TouchableOpacity, 
    Image, 
    SafeAreaView,
    Dimensions 
} from 'react-native';

const { width } = Dimensions.get('window');

const LandingPage = ({ navigation }) => {
    const { colors, spacing, shadows } = useTheme();
    
    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.topSection}>
                <View style={[styles.logoContainer, { backgroundColor: colors.surface, ...shadows.premium }]}>
                    <Image 
                        source={require('../../assets/logo.png')} 
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>
                <Text style={[styles.brandName, { color: colors.text }]}>Gainwell</Text>
                <Text style={[styles.tagName, { color: colors.textSecondary }]}>Asset Management System</Text>
            </View>

            <View style={styles.bottomSection}>
                <View style={styles.textGroup}>
                    <Text style={[styles.mainTitle, { color: colors.text }]}>Optimize Your{"\n"}Logistics Flow</Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Track movements, manage inventory, and enhance efficiency with one powerful interface.</Text>
                </View>

                <View style={styles.btnGroup}>
                    <TouchableOpacity 
                        style={[styles.primaryBtn, { backgroundColor: colors.primary, ...shadows.premium }]} 
                        onPress={() => navigation.navigate('Login')}
                        activeOpacity={0.8}
                    >
                        <Text style={[styles.primaryBtnText, { color: colors.white }]}>Get Started</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[styles.secondaryBtn, { borderColor: colors.border }]} 
                        onPress={() => navigation.navigate('Register')}
                        activeOpacity={0.6}
                    >
                        <Text style={[styles.secondaryBtnText, { color: colors.text }]}>Create Account</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topSection: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 40,
    },
    logoContainer: {
        width: 100,
        height: 100,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    logo: {
        width: 60,
        height: 60,
    },
    brandName: {
        fontSize: 32,
        fontWeight: '900',
        letterSpacing: -1,
    },
    tagName: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 4,
    },
    bottomSection: {
        paddingHorizontal: 30,
        paddingBottom: 60,
    },
    textGroup: {
        marginBottom: 40,
    },
    mainTitle: {
        fontSize: 40,
        fontWeight: '900',
        lineHeight: 46,
        letterSpacing: -1.5,
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '500',
    },
    btnGroup: {
        gap: 16,
    },
    primaryBtn: {
        height: 64,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    primaryBtnText: {
        fontSize: 18,
        fontWeight: '700',
    },
    secondaryBtn: {
        height: 64,
        borderRadius: 100,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    secondaryBtnText: {
        fontSize: 18,
        fontWeight: '700',
    },
});

export default LandingPage;
