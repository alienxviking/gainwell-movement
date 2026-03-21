export const COLORS = {
  primary: '#003366', // Gainwell Deep Blue
  secondary: '#FFCC00', // Gainwell Gold
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#1E293B',
  textSecondary: '#64748B',
  border: '#E2E8F0',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  info: '#3B82F6',
  white: '#FFFFFF',
  black: '#000000',
  glass: 'rgba(255, 255, 255, 0.7)',
  glassDark: 'rgba(0, 51, 102, 0.1)',
  gradientPrimary: ['#003366', '#004A99'],
  gradientSecondary: ['#FFCC00', '#FFD700'],
  statusCompletedBg: '#DCFCE7',
  statusPendingBg: '#FEF9C3',
  statusText: '#14532D',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const SIZES = {
  radius: 12,
  radiusSm: 8,
  radiusLg: 20,
  padding: 20,
  fontSm: 12,
  fontMd: 16,
  fontLg: 20,
  fontXl: 24,
};

export const SHADOWS = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  premium: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  }
};
