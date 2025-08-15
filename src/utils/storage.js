import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Storage utility functions for AsyncStorage operations
 */

export const STORAGE_KEYS = {
  NOTES: '@notes',
  THEME: '@theme',
  USER_PREFERENCES: '@user_preferences',
};

/**
 * Store data in AsyncStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to store
 * @returns {Promise<boolean>} - Success status
 */
export const storeData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    
    // Special handling for theme key - more important to persist
    if (key === '@theme' || key === STORAGE_KEYS.THEME) {
      console.log(`Persisting theme value: ${value}`);
      
      // For theme, try multiple times with increasing timeouts
      try {
        await AsyncStorage.setItem(key, jsonValue);
        console.log(`Theme stored successfully: ${value}`);
        return true;
      } catch (firstError) {
        console.warn(`First attempt to store theme failed, retrying...`, firstError);
        
        // Wait and retry
        await new Promise(resolve => setTimeout(resolve, 300));
        
        try {
          await AsyncStorage.setItem(key, jsonValue);
          console.log(`Theme stored successfully on second attempt: ${value}`);
          return true;
        } catch (secondError) {
          console.error(`Failed to store theme after multiple attempts:`, secondError);
          return false;
        }
      }
    } else {
      // Normal storage for other keys
      await AsyncStorage.setItem(key, jsonValue);
      return true;
    }
  } catch (error) {
    console.error(`Error storing data for key ${key}:`, error);
    return false;
  }
};

/**
 * Retrieve data from AsyncStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {Promise<any>} - Retrieved value or default
 */
export const getData = async (key, defaultValue = null) => {
  try {
    // Special handling for theme key
    if (key === '@theme' || key === STORAGE_KEYS.THEME) {
      console.log(`Retrieving theme preference...`);
      
      try {
        const jsonValue = await AsyncStorage.getItem(key);
        const themeValue = jsonValue != null ? JSON.parse(jsonValue) : defaultValue;
        console.log(`Retrieved theme value: ${themeValue}`);
        return themeValue;
      } catch (firstError) {
        console.warn(`First attempt to get theme failed, retrying...`, firstError);
        
        // Wait and retry
        await new Promise(resolve => setTimeout(resolve, 300));
        
        try {
          const jsonValue = await AsyncStorage.getItem(key);
          const themeValue = jsonValue != null ? JSON.parse(jsonValue) : defaultValue;
          console.log(`Retrieved theme value on second attempt: ${themeValue}`);
          return themeValue;
        } catch (secondError) {
          console.error(`Failed to get theme after multiple attempts:`, secondError);
          return defaultValue;
        }
      }
    } else {
      // Normal retrieval for other keys
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : defaultValue;
    }
  } catch (error) {
    console.error(`Error retrieving data for key ${key}:`, error);
    // Return default value on any error
    return defaultValue;
  }
};

/**
 * Remove data from AsyncStorage
 * @param {string} key - Storage key
 * @returns {Promise<boolean>} - Success status
 */
export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing data for key ${key}:`, error);
    return false;
  }
};

/**
 * Clear all AsyncStorage data
 * @returns {Promise<boolean>} - Success status
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing all data:', error);
    return false;
  }
};

/**
 * Get all keys from AsyncStorage
 * @returns {Promise<string[]>} - Array of keys
 */
export const getAllKeys = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    return keys;
  } catch (error) {
    console.error('Error getting all keys:', error);
    return [];
  }
};

/**
 * Batch set multiple items
 * @param {Array<[string, any]>} keyValuePairs - Array of [key, value] pairs
 * @returns {Promise<boolean>} - Success status
 */
export const multiSet = async (keyValuePairs) => {
  try {
    const stringifiedPairs = keyValuePairs.map(([key, value]) => [
      key,
      JSON.stringify(value),
    ]);
    await AsyncStorage.multiSet(stringifiedPairs);
    return true;
  } catch (error) {
    console.error('Error in batch set operation:', error);
    return false;
  }
};

/**
 * Batch get multiple items
 * @param {string[]} keys - Array of keys
 * @returns {Promise<Object>} - Object with key-value pairs
 */
export const multiGet = async (keys) => {
  try {
    const result = await AsyncStorage.multiGet(keys);
    const data = {};
    
    result.forEach(([key, value]) => {
      if (value !== null) {
        try {
          data[key] = JSON.parse(value);
        } catch (parseError) {
          console.error(`Error parsing value for key ${key}:`, parseError);
          data[key] = value;
        }
      }
    });
    
    return data;
  } catch (error) {
    console.error('Error in batch get operation:', error);
    return {};
  }
};
