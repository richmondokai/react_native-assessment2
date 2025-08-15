/**
 * Theme configuration for light and dark modes
 */

export const lightTheme = {
  name: 'light',
  colors: {
    // Background colors
    background: '#FFFFFF',
    surface: '#F8F9FA',
    surfaceVariant: '#F1F3F4',
    
    // Primary colors
    primary: '#6366F1',
    primaryVariant: '#4F46E5',
    onPrimary: '#FFFFFF',
    
    // Secondary colors
    secondary: '#64748B',
    secondaryVariant: '#475569',
    onSecondary: '#FFFFFF',
    
    // Text colors
    text: '#1F2937',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    onSurface: '#1F2937',
    
    // Accent colors
    accent: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    success: '#10B981',
    
    // Border colors
    border: '#E5E7EB',
    borderVariant: '#D1D5DB',
    
    // Special colors
    shadow: '#00000020',
    overlay: '#00000040',
    disabled: '#9CA3AF',
    
    // Note-specific colors
    noteCard: '#FFFFFF',
    noteCardBorder: '#E5E7EB',
    favoriteIcon: '#F59E0B',
    deleteIcon: '#EF4444',
    
    // Input colors
    inputBackground: '#F9FAFB',
    inputBorder: '#D1D5DB',
    inputFocused: '#6366F1',
    placeholder: '#9CA3AF',
  },
};

export const darkTheme = {
  name: 'dark',
  colors: {
    // Background colors
    background: '#111827',
    surface: '#1F2937',
    surfaceVariant: '#374151',
    
    // Primary colors
    primary: '#818CF8',
    primaryVariant: '#6366F1',
    onPrimary: '#111827',
    
    // Secondary colors
    secondary: '#94A3B8',
    secondaryVariant: '#64748B',
    onSecondary: '#111827',
    
    // Text colors
    text: '#F9FAFB',
    textSecondary: '#D1D5DB',
    textTertiary: '#9CA3AF',
    onSurface: '#F9FAFB',
    
    // Accent colors
    accent: '#34D399',
    error: '#F87171',
    warning: '#FBBF24',
    success: '#34D399',
    
    // Border colors
    border: '#374151',
    borderVariant: '#4B5563',
    
    // Special colors
    shadow: '#00000040',
    overlay: '#00000060',
    disabled: '#6B7280',
    
    // Note-specific colors
    noteCard: '#1F2937',
    noteCardBorder: '#374151',
    favoriteIcon: '#FBBF24',
    deleteIcon: '#F87171',
    
    // Input colors
    inputBackground: '#374151',
    inputBorder: '#4B5563',
    inputFocused: '#818CF8',
    placeholder: '#9CA3AF',
  },
};

/**
 * Get theme by name
 * @param {string} themeName - Theme name ('light' or 'dark')
 * @returns {Object} - Theme object
 */
export const getTheme = (themeName) => {
  switch (themeName) {
    case 'dark':
      return darkTheme;
    case 'light':
    default:
      return lightTheme;
  }
};

/**
 * Common spacing values
 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

/**
 * Common font sizes
 */
export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
};

/**
 * Common font weights
 */
export const fontWeight = {
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

/**
 * Common border radius values
 */
export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 999,
};

/**
 * Shadow presets
 */
export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
};


