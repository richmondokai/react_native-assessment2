import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { spacing, fontSize, fontWeight } from '../styles/themes';

/**
 * LoadingSpinner component for showing loading states
 */
const LoadingSpinner = ({ 
  size = 'large', 
  text = 'Loading...', 
  style,
  showText = true 
}) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator 
        size={size} 
        color={colors.primary} 
        accessibilityLabel="Loading"
      />
      {showText && (
        <Text style={styles.text}>{text}</Text>
      )}
    </View>
  );
};

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  text: {
    marginTop: spacing.md,
    fontSize: fontSize.md,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
    textAlign: 'center',
  },
});

export default LoadingSpinner;
