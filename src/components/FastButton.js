import React from 'react';
import { 
  TouchableOpacity, 
  TouchableNativeFeedback, 
  Platform, 
  View, 
  Text,
  StyleSheet 
} from 'react-native';

/**
 * FastButton component that provides immediate response to touch events
 * with zero delay and optimized performance.
 * 
 * @param {Object} props - Component props
 * @returns {React.Component} - High-performance button component
 */
const FastButton = ({ 
  onPress,
  title,
  children,
  style,
  textStyle,
  disabled = false,
  accessibilityLabel,
  accessibilityRole = "button",
  ...props 
}) => {
  // Direct event handler without any wrapper function
  const buttonProps = {
    onPress,
    disabled,
    accessibilityLabel: accessibilityLabel || title,
    accessibilityRole,
    delayPressIn: 0,
    pressRetentionOffset: { top: 20, left: 20, bottom: 20, right: 20 },
    hitSlop: { top: 10, bottom: 10, left: 10, right: 10 },
    ...props
  };

  // Use platform-specific implementation for best performance
  if (Platform.OS === 'android') {
    return (
      <TouchableNativeFeedback
        background={TouchableNativeFeedback.Ripple('rgba(0, 0, 0, 0.15)', false)}
        useForeground={true}
        {...buttonProps}
      >
        <View style={[styles.button, disabled && styles.disabled, style]}>
          {title ? (
            <Text style={[styles.text, disabled && styles.disabledText, textStyle]}>
              {title}
            </Text>
          ) : children}
        </View>
      </TouchableNativeFeedback>
    );
  }
  
  // iOS implementation with zero delay
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={[styles.button, disabled && styles.disabled, style]}
      {...buttonProps}
    >
      {title ? (
        <Text style={[styles.text, disabled && styles.disabledText, textStyle]}>
          {title}
        </Text>
      ) : children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.6,
  },
});

export default FastButton;
