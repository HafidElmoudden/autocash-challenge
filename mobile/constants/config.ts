export const API_BASE_URL = 'http://192.168.1.100:8080/api';

export const API_ENDPOINTS = {
  VOITURES: '/voitures',
  VOITURES_BY_ID: (id: number) => `/voitures/${id}`,
  VOITURES_SEARCH: '/voitures/search',
  VOITURES_BY_STATUT: (statut: string) => `/voitures/statut/${statut}`,
};

export const COLORS = {
  primary: '#3d77fd',
  primaryLight: '#dae7ff',
  secondary: '#5B6CFF',
  success: '#01c89a', 
  successBg: '#eafff7',
  warning: '#F59E0B',
  danger: '#EF4444',
  white: '#FFFFFF',
  black: '#212121', 
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#8695aa',
  gray500: '#64748b',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  text: '#212121',
  textSecondary: '#64748b',
  border: '#E5E7EB',
  background: '#F8F9FD',
  backgroundSecondary: '#F9FAFB',
  inputBackground: '#f2f5fa',
  purple50: '#EEF2FF',
  purple500: '#6164F3',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const TYPOGRAPHY = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodyBold: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  small: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
};
