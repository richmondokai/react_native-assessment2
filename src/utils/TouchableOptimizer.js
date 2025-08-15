/**
 * TouchableOptimizer.js
 * 
 * This utility provides optimized touchable components with better response times
 * and feedback for improved user experience.
 */

import React from 'react';
import { 
  TouchableOpacity, 
  TouchableNativeFeedback, 
  Platform, 
  View 
} from 'react-native';

/**
 * OptimizedTouchable component that provides faster response times
 * by optimizing the touch feedback mechanism based on the platform.
 * 
 * @param {Object} props - Component props
 * @returns {React.Component} - Optimized touchable component
 */
export const OptimizedTouchable = ({ 
  children, 
  style, 
  hitSlop = { top: 8, bottom: 8, left: 8, right: 8 },
  delayPressIn = 0,
  activeOpacity = 0.7,
  pressRetentionOffset = { top: 20, left: 20, bottom: 20, right: 20 },
  ...props 
}) => {
  // Use TouchableNativeFeedback on Android for better performance
  if (Platform.OS === 'android') {
    return (
      <TouchableNativeFeedback
        background={TouchableNativeFeedback.Ripple('rgba(0, 0, 0, 0.15)', false)}
        hitSlop={hitSlop}
        delayPressIn={delayPressIn}
        pressRetentionOffset={pressRetentionOffset}
        useForeground={true}
        {...props}
      >
        <View style={style}>
          {children}
        </View>
      </TouchableNativeFeedback>
    );
  }
  
  // Use optimized TouchableOpacity on iOS
  return (
    <TouchableOpacity
      style={style}
      hitSlop={hitSlop}
      delayPressIn={delayPressIn}
      activeOpacity={activeOpacity}
      pressRetentionOffset={pressRetentionOffset}
      {...props}
    >
      {children}
    </TouchableOpacity>
  );
};

/**
 * Enhanced version of TouchableOpacity with optimized configurations
 * for better responsiveness.
 */
export const EnhancedTouchableOpacity = ({ 
  activeOpacity = 0.7,
  delayPressIn = 0,
  hitSlop = { top: 8, bottom: 8, left: 8, right: 8 },
  pressRetentionOffset = { top: 20, left: 20, bottom: 20, right: 20 },
  ...props 
}) => (
  <TouchableOpacity
    activeOpacity={activeOpacity}
    delayPressIn={delayPressIn}
    hitSlop={hitSlop}
    pressRetentionOffset={pressRetentionOffset}
    {...props}
  />
);

export default {
  OptimizedTouchable,
  EnhancedTouchableOpacity
};
