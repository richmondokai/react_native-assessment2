import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { spacing, fontSize, fontWeight, shadows } from '../styles/themes';

/**
 * FloatingActionButton component for primary actions
 */
const FloatingActionButton = ({ 
  onPress, 
  icon = '+', 
  style,
  disabled = false,
  accessibilityLabel = 'Add new note' 
}) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const handlePress = () => {
    if (onPress && typeof onPress === 'function') {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container, 
        disabled && styles.disabled,
        style
      ]}
      onPress={handlePress}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      activeOpacity={0.6}
      delayPressIn={0}
      hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
    >
      <Text style={[styles.icon, disabled && styles.iconDisabled]}>
        {icon}
      </Text>
    </TouchableOpacity>
  );
};

const createStyles = (colors) => StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3B82F6', // Bright blue
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.lg,
  },
  disabled: {
    backgroundColor: colors.disabled,
  },
  icon: {
    fontSize: fontSize.xxl,
    color: colors.onPrimary,
    fontWeight: fontWeight.normal,
  },
  iconDisabled: {
    color: colors.textTertiary,
  },
});

export default FloatingActionButton;