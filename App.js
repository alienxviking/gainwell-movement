import 'react-native-url-polyfill/auto';
import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { MovementProvider } from './src/context/MovementContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import LandingPage from './src/pages/LandingPage';
import LoginPage from './src/pages/LoginPage';
import RegisterPage from './src/pages/RegisterPage';
import ForgotPasswordPage from './src/pages/ForgotPasswordPage';
import DashboardPage from './src/pages/DashboardPage';
import ProfilePage from './src/pages/ProfilePage';
import AccountSettingsPage from './src/pages/AccountSettingsPage';
import NotificationSettingsPage from './src/pages/NotificationSettingsPage';
import CompleteProfilePage from './src/pages/CompleteProfilePage';
import MovementFormPage from './src/pages/MovementFormPage';
import AdminDashboardPage from './src/pages/AdminDashboardPage';
import { COLORS } from './src/constants/theme';
import { StatusBar } from 'expo-status-bar';
import { CustomAlert } from './src/components/CustomAlert';

const Stack = createStackNavigator();

const Navigation = () => {
  const { user, loading } = useAuth();
  const { colors } = useTheme();
 
  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surface,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: '800',
        },
        cardStyle: { backgroundColor: colors.background },
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
      }}
    >
      {!user ? (
        <>
          <Stack.Screen
            name="Landing"
            component={LandingPage}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Login"
            component={LoginPage}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Register"
            component={RegisterPage}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPasswordPage}
            options={{ headerShown: false }}
          />
        </>
      ) : (!user.number || (!user.postingLoc && !user.posting_loc)) ? (
        <>
          <Stack.Screen
            name="CompleteProfile"
            component={CompleteProfilePage}
            options={{ headerShown: false }}
          />
        </>
      ) : user.email === 'admin@gainwellindia.com' ? (
        <>
          <Stack.Screen
            name="AdminDashboard"
            component={AdminDashboardPage}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Dashboard"
            component={DashboardPage}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Profile"
            component={ProfilePage}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="NewMovement"
            component={MovementFormPage}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="AccountSettings"
            component={AccountSettingsPage}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="NotificationSettings"
            component={NotificationSettingsPage}
            options={{ headerShown: false }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

const Main = () => {
  const { isDark } = useTheme();
  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <NavigationContainer>
        <Navigation />
        <CustomAlert />
      </NavigationContainer>
    </>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MovementProvider>
          <SafeAreaProvider>
            <Main />
          </SafeAreaProvider>
        </MovementProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
