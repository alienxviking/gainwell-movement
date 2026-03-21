export const LIGHT_COLORS = {
  primary: '#0F172A', // Saturated Deep Indigo
  secondary: '#3B82F6', 
  background: '#FFFFFF', 
  surface: '#FFFFFF',
  inputBackground: '#F4F6F8',
  text: '#111827',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  info: '#3B82F6',
  white: '#FFFFFF',
  black: '#000000',
  statusCompletedBg: '#ECFDF5', 
  statusPendingBg: '#FEFCE8', 
  statusText: '#065F46',
};

export const DARK_COLORS = {
  primary: '#818CF8', // Indigo 400 (Popping for Dark)
  secondary: '#60A5FA', 
  background: '#020617', // Slate 950
  surface: '#0F172A', // Slate 900
  inputBackground: '#1E293B', // Slate 800
  text: '#F8FAFC', // Slate 50
  textSecondary: '#94A3B8', // Slate 400
  border: '#334155', // Slate 700
  error: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
  info: '#60A5FA',
  white: '#FFFFFF',
  black: '#000000',
  statusCompletedBg: 'rgba(52, 211, 153, 0.1)', 
  statusPendingBg: 'rgba(251, 191, 36, 0.1)', 
  statusText: '#34D399',
};

export const COLORS = LIGHT_COLORS; // Legacy export for compatibility during migration

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const SIZES = {
  radius: 20, 
  radiusSm: 12, 
  radiusLg: 100, // True pills
  padding: 20, 
  fontSm: 13, 
  fontMd: 15, // Better base font size than 16
  fontLg: 18,
  fontXl: 24,
};

export const SHADOWS = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  premium: { 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 6,
  }
};
