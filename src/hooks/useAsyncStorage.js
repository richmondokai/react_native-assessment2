import { useState, useEffect, useCallback } from 'react';
import { storeData, getData } from '../utils/storage';

/**
 * Custom hook for AsyncStorage operations with state management
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {Object} - Storage state and methods
 */
const useAsyncStorage = (key, defaultValue = null) => {
  const [value, setValue] = useState(defaultValue);
  const [loading, setLoading] = useState(true); // Start with loading true until initial data is loaded
  const [error, setError] = useState(null);

  // Load value from AsyncStorage on mount
  useEffect(() => {
    const loadInitialValue = async () => {
      try {
        setLoading(true);
        const storedValue = await getData(key, defaultValue);
        setValue(storedValue);
        // Only log for theme key or on first load
        if (key === '@theme' || key === '@theme_preference' || key === 'STORAGE_KEYS.THEME') {
          console.log(`Loaded value for key ${key}:`, storedValue);
        }
      } catch (err) {
        console.error(`Error loading initial value for key ${key}:`, err);
        setError(err);
        // Use default value on error
        setValue(defaultValue);
      } finally {
        setLoading(false);
      }
    };
    
    loadInitialValue();
    
    // Safety timeout to prevent infinite loading - longer timeout for theme persistence
    const timeoutId = setTimeout(() => {
      if (loading) {
        // For theme key, we want to be more careful not to reset to default
        if (key === '@theme' || key === 'STORAGE_KEYS.THEME') {
          console.warn(`AsyncStorage timeout for theme key - keeping current value`);
          setLoading(false);
          // Don't reset theme to default - keep whatever value we have
        } else {
          console.warn(`AsyncStorage timeout for key ${key} - using default value`);
          setLoading(false);
          setValue(defaultValue);
        }
      }
    }, 8000); // Increased timeout to 8 seconds
    
    return () => clearTimeout(timeoutId);
  }, [key, defaultValue]); // Run when key or defaultValue changes

  // Update state and persist to storage
  const updateValue = useCallback(async (newValue) => {
    try {
      setError(null);
      setValue(newValue);
      
      // Persist to AsyncStorage
      const success = await storeData(key, newValue);
      
      if (success) {
        console.log(`Updated and persisted value for key ${key}`);
      } else {
        console.warn(`Updated value for key ${key} in memory only`);
      }
      
      return true;
    } catch (err) {
      console.error(`Error updating value for key ${key}:`, err);
      setError(err);
      return false;
    }
  }, [key]);

  // Remove value from storage and reset to default
  const removeValue = useCallback(async () => {
    try {
      setError(null);
      
      // Update state immediately
      setValue(defaultValue);
      
      // Remove from AsyncStorage
      const { removeData } = await import('../utils/storage');
      const success = await removeData(key);
      
      if (!success) {
        // Revert state if removal failed
        setValue(value);
        throw new Error('Failed to remove value');
      }
      
      return true;
    } catch (err) {
      console.error(`Error removing value for key ${key}:`, err);
      setError(err);
      
      // Revert to previous value on error
      setValue(value);
      return false;
    }
  }, [key, value, defaultValue]);

  // Refresh value from storage
  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const storedValue = await getData(key, defaultValue);
      setValue(storedValue);
      
      return true;
    } catch (err) {
      console.error(`Error refreshing value for key ${key}:`, err);
      setError(err);
      return false;
    } finally {
      setLoading(false);
    }
  }, [key, defaultValue]);

  return {
    value,
    setValue: updateValue,
    removeValue,
    refresh,
    loading,
    error,
    hasError: error !== null,
    isReady: !loading && error === null,
  };
};

export default useAsyncStorage;
