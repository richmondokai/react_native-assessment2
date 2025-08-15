import React, { useState, useEffect, useContext, createContext } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme } from '../styles/themes';

// Create theme context
const ThemeContext = createContext();

// Theme storage key
const THEME_PREFERENCE_KEY = '@theme_preference';

export const ThemeProvider = ({ children }) => {
  // Get device color scheme
  const deviceColorScheme = useColorScheme();
  
  // State for dark mode
  const [isDark, setIsDark] = useState(false);
  
  // Load saved theme on mount
  useEffect(() => {
    const loadSavedTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_PREFERENCE_KEY);
        console.log('Loaded saved theme:', savedTheme);
        
        if (savedTheme) {
          // Apply saved theme
          setIsDark(savedTheme === 'dark');
        } else {
          // No saved theme, use device theme
          setIsDark(deviceColorScheme === 'dark');
        }
      } catch (error) {
        console.error('Error loading theme:', error);
        // Fallback to device theme
        setIsDark(deviceColorScheme === 'dark');
      }
    };
    
    loadSavedTheme();
  }, [deviceColorScheme]);
  
  // Toggle theme function
  const toggleTheme = async () => {
    try {
      const newTheme = !isDark ? 'dark' : 'light';
      setIsDark(!isDark);
      await AsyncStorage.setItem(THEME_PREFERENCE_KEY, newTheme);
      console.log(`Theme toggled to: ${newTheme}`);
      return true;
    } catch (error) {
      console.error('Error toggling theme:', error);
      return false;
    }
  };
  
  // Get current theme object
  const theme = isDark ? darkTheme : lightTheme;
  
  // Context value
  const contextValue = {
    isDark,
    theme,
    colors: theme.colors,
    toggleTheme
  };
  
  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use theme
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;