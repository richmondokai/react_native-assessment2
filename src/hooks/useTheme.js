import { useState, useEffect, useCallback } from 'react';
import { Appearance } from 'react-native';
import { getTheme, lightTheme, darkTheme } from '../styles/themes';
import { STORAGE_KEYS } from '../utils/storage';
import useAsyncStorage from './useAsyncStorage';

/**
 * Custom hook for theme management with system preference detection and persistence
 * @returns {Object} - Theme state and methods
 */
const useTheme = () => {
  // Use AsyncStorage to persist theme preference
  const { value: storedTheme, setValue: setStoredTheme } = useAsyncStorage(
    STORAGE_KEYS.THEME,
    'system'
  );

  // System theme detection
  const [systemTheme, setSystemTheme] = useState(
    Appearance.getColorScheme() || 'light'
  );

  // Current active theme
  const [currentTheme, setCurrentTheme] = useState('light');

  // Listen to system theme changes
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemTheme(colorScheme || 'light');
    });

    return () => subscription?.remove();
  }, []);

  // Apply stored theme preference or system theme
  useEffect(() => {
    try {
      console.log(`Theme hook: stored theme = ${storedTheme}, system theme = ${systemTheme}`);
      
      // Handle cases where storedTheme might be null/undefined
      if (storedTheme) {
        if (storedTheme === 'system') {
          setCurrentTheme(systemTheme);
          console.log(`Applied system theme: ${systemTheme}`);
        } else {
          setCurrentTheme(storedTheme);
          console.log(`Applied explicit theme: ${storedTheme}`);
        }
      } else {
        // If no stored theme, default to system theme
        setCurrentTheme(systemTheme);
        console.log(`No stored theme, using system theme: ${systemTheme}`);
        
        // Also persist this choice
        setStoredTheme('system').catch(err => 
          console.error('Failed to save initial theme preference:', err)
        );
      }
    } catch (error) {
      console.error('Error applying theme preference:', error);
      // Fallback to light theme in case of errors
      setCurrentTheme('light');
    }
  }, [storedTheme, systemTheme, setStoredTheme]);

  // Toggle between light and dark themes
  const toggleTheme = useCallback(async () => {
    try {
      // If current theme is system-based, switch to explicit light/dark
      let newTheme;
      if (storedTheme === 'system') {
        newTheme = systemTheme === 'light' ? 'dark' : 'light';
      } else {
        newTheme = currentTheme === 'light' ? 'dark' : 'light';
      }
      
      console.log(`Toggling theme from ${currentTheme} to ${newTheme}`);
      
      // Update local state immediately for responsive UI
      setCurrentTheme(newTheme);
      
      // Persist to storage with retry mechanism
      try {
        await setStoredTheme(newTheme);
        console.log(`Theme preference saved: ${newTheme}`);
      } catch (storageError) {
        console.error('Failed to save theme preference, retrying...', storageError);
        
        // Retry once after a short delay
        setTimeout(async () => {
          try {
            await setStoredTheme(newTheme);
            console.log(`Theme preference saved on retry: ${newTheme}`);
          } catch (retryError) {
            console.error('Failed to save theme preference on retry:', retryError);
          }
        }, 500);
      }
      
      return true;
    } catch (error) {
      console.error('Error toggling theme:', error);
      return false;
    }
  }, [currentTheme, storedTheme, systemTheme, setStoredTheme]);

  // Set specific theme
  const setTheme = useCallback(async (theme) => {
    try {
      console.log(`Setting theme to: ${theme}`);
      
      // Update local state immediately
      setCurrentTheme(theme);
      
      // Persist with retry mechanism
      try {
        await setStoredTheme(theme);
        console.log(`Theme preference saved: ${theme}`);
      } catch (storageError) {
        console.error('Failed to save theme preference, retrying...', storageError);
        
        // Retry once after a short delay
        setTimeout(async () => {
          try {
            await setStoredTheme(theme);
            console.log(`Theme preference saved on retry: ${theme}`);
          } catch (retryError) {
            console.error('Failed to save theme preference on retry:', retryError);
          }
        }, 500);
      }
      
      return true;
    } catch (error) {
      console.error('Error setting theme:', error);
      return false;
    }
  }, [setStoredTheme]);

  // Reset to system theme
  const resetToSystem = useCallback(async () => {
    try {
      console.log('Resetting to system theme');
      
      // Update local state immediately
      setCurrentTheme(systemTheme);
      
      // Persist with retry mechanism
      try {
        await setStoredTheme('system');
        console.log('Theme preference saved: system');
      } catch (storageError) {
        console.error('Failed to save system theme preference, retrying...', storageError);
        
        // Retry once after a short delay
        setTimeout(async () => {
          try {
            await setStoredTheme('system');
            console.log('System theme preference saved on retry');
          } catch (retryError) {
            console.error('Failed to save system theme preference on retry:', retryError);
          }
        }, 500);
      }
      
      return true;
    } catch (error) {
      console.error('Error resetting to system theme:', error);
      return false;
    }
  }, [systemTheme, setStoredTheme]);

  // Theme state queries
  const isDark = currentTheme === 'dark';
  const isLight = currentTheme === 'light';
  const isSystemDefault = storedTheme === 'system';

  // Get theme data based on current theme
  const themeData = getTheme(currentTheme);

  return {
    // Current theme state
    theme: currentTheme,
    isDark,
    isLight,
    isSystemDefault,
    systemTheme,
    preference: storedTheme,
    
    // Theme methods
    toggleTheme,
    setTheme,
    resetToSystem,
    setLightTheme: () => setTheme('light'),
    setDarkTheme: () => setTheme('dark'),
    
    // Theme data
    themeData,
    colors: themeData.colors,
    
    // Direct theme objects
    lightTheme,
    darkTheme,
  };
};

export default useTheme;