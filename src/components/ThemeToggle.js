import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { spacing, fontSize, fontWeight, borderRadius } from '../styles/themes';

/**
 * Theme toggle component for switching between light and dark themes
 */
const ThemeToggle = ({ style, showLabel = true }) => {
  const { isDark, toggleTheme, colors } = useTheme();

  const handleToggle = () => {
    toggleTheme();
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={handleToggle}
      accessibilityLabel={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
      delayPressIn={0}
      activeOpacity={0.6}
    >
      <View style={[
        styles.toggleContainer, 
        { 
          backgroundColor: colors.border,
          borderColor: colors.borderVariant 
        }
      ]}>
        {/* Active indicator */}
        <View style={[
          styles.activeIndicator,
          { 
            backgroundColor: isDark ? colors.primary : colors.surface,
            transform: [{ translateX: isDark ? 30 : 0 }]
          }
        ]} />
        
        {/* Sun icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>☀️</Text>
        </View>
        
        {/* Moon icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>🌙</Text>
        </View>
      </View>
      
      {showLabel && (
        <Text style={[styles.label, { color: colors.textSecondary }]}>
          {isDark ? 'Dark' : 'Light'} Theme
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  toggleContainer: {
    width: 64,
    height: 34,
    borderRadius: 17,
    flexDirection: 'row',
    padding: 2,
    position: 'relative',
    borderWidth: 1,
  },
  activeIndicator: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    top: 1,
    left: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  icon: {
    fontSize: fontSize.md,
  },
  label: {
    marginTop: spacing.xs,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
});

export default ThemeToggle;