/**
 * Theme utility functions for validation and safety
 */

// Default colors to use as fallbacks
const DEFAULT_LIGHT_COLORS = {
  background: '#FFFFFF',
  surface: '#F8F9FA',
  text: '#1F2937',
  textSecondary: '#6B7280',
  primary: '#6366F1',
  border: '#E5E7EB',
  noteCard: '#FFFFFF',
  inputBackground: '#F9FAFB',
};

const DEFAULT_DARK_COLORS = {
  background: '#111827',
  surface: '#1F2937',
  text: '#F9FAFB',
  textSecondary: '#D1D5DB',
  primary: '#818CF8',
  border: '#374151',
  noteCard: '#1F2937',
  inputBackground: '#374151',
};

/**
 * Validates that a theme colors object has all required properties
 * @param {Object} colors - Theme colors object to validate
 * @returns {boolean} - True if valid, false if missing required colors
 */
export const validateThemeColors = (colors) => {
  if (!colors) return false;
  
  // Required color properties that must exist
  const requiredColors = [
    'background',
    'surface',
    'text',
    'textSecondary',
    'primary',
    'border',
    'noteCard',
    'inputBackground',
  ];
  
  return requiredColors.every(colorKey => 
    colors[colorKey] && typeof colors[colorKey] === 'string'
  );
};

/**
 * Gets safe theme colors, using fallbacks for any missing colors
 * @param {Object} colors - Theme colors object
 * @param {boolean} isDark - Whether dark theme is active
 * @returns {Object} - Safe theme colors object with fallbacks
 */
export const getSafeThemeColors = (colors = {}, isDark = false) => {
  const defaults = isDark ? DEFAULT_DARK_COLORS : DEFAULT_LIGHT_COLORS;
  
  // Return a new object with defaults for any missing colors
  return {
    ...defaults,
    ...colors,
  };
};
