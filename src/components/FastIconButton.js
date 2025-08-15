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
 * FastIconButton component for icon-based buttons with immediate response
 * 
 * @param {Object} props - Component props
 * @returns {React.Component} - High-performance icon button component
 */
const FastIconButton = ({ 
  onPress,
  icon,
  iconStyle,
  style,
  disabled = false,
  accessibilityLabel,
  accessibilityRole = "button",
  ...props 
}) => {
  // Direct event handler without any wrapper function
  const buttonProps = {
    onPress,
    disabled,
    accessibilityLabel,
    accessibilityRole,
    delayPressIn: 0,
    pressRetentionOffset: { top: 20, left: 20, bottom: 20, right: 20 },
    hitSlop: { top: 15, bottom: 15, left: 15, right: 15 },
    ...props
  };

  // Use platform-specific implementation for best performance
  if (Platform.OS === 'android') {
    return (
      <TouchableNativeFeedback
        background={TouchableNativeFeedback.Ripple('rgba(0, 0, 0, 0.15)', true)}
        useForeground={true}
        {...buttonProps}
      >
        <View style={[styles.button, disabled && styles.disabled, style]}>
          <Text style={[styles.icon, disabled && styles.disabledIcon, iconStyle]}>
            {icon}
          </Text>
        </View>
      </TouchableNativeFeedback>
    );
  }
  
  // iOS implementation with zero delay
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      style={[styles.button, disabled && styles.disabled, style]}
      {...buttonProps}
    >
      <Text style={[styles.icon, disabled && styles.disabledIcon, iconStyle]}>
        {icon}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  icon: {
    fontSize: 20,
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  disabledIcon: {
    opacity: 0.6,
  },
});

export default FastIconButton;
