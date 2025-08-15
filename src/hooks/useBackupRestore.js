import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { storeData, getData, STORAGE_KEYS } from '../utils/storage';

/**
 * Custom hook for backup and restore functionality
 */
const useBackupRestore = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Create a backup of all app data
  const createBackup = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Get all app data
      const notes = await getData(STORAGE_KEYS.NOTES, []);
      const theme = await getData(STORAGE_KEYS.THEME, 'system');
      const userPreferences = await getData(STORAGE_KEYS.USER_PREFERENCES, {});

      const backupData = {
        version: '1.0.0',
        timestamp: new Date().toISOString(),
        data: {
          notes,
          theme,
          userPreferences,
        },
        metadata: {
          notesCount: notes.length,
          favoriteNotesCount: notes.filter(note => note.isFavorite).length,
          totalWords: notes.reduce((sum, note) => sum + (note.wordCount || 0), 0),
        },
      };

      return JSON.stringify(backupData, null, 2);
    } catch (err) {
      console.error('Error creating backup:', err);
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Restore data from backup
  const restoreFromBackup = useCallback(async (backupString) => {
    try {
      setLoading(true);
      setError(null);

      // Parse backup data
      const backupData = JSON.parse(backupString);

      // Validate backup structure
      if (!backupData.data || !backupData.version) {
        throw new Error('Invalid backup format');
      }

      // Show confirmation dialog
      return new Promise((resolve) => {
        Alert.alert(
          'Restore Backup',
          `This will replace all current data with backup from ${new Date(backupData.timestamp).toLocaleString()}.\n\nBackup contains:\n• ${backupData.metadata?.notesCount || 0} notes\n• ${backupData.metadata?.favoriteNotesCount || 0} favorites\n\nContinue?`,
          [
            {
              text: 'Cancel',
              style: 'cancel',
              onPress: () => resolve(false),
            },
            {
              text: 'Restore',
              style: 'destructive',
              onPress: async () => {
                try {
                  // Restore all data
                  await storeData(STORAGE_KEYS.NOTES, backupData.data.notes || []);
                  await storeData(STORAGE_KEYS.THEME, backupData.data.theme || 'system');
                  await storeData(STORAGE_KEYS.USER_PREFERENCES, backupData.data.userPreferences || {});

                  Alert.alert(
                    'Restore Successful',
                    'Your data has been restored successfully. Please restart the app to see changes.',
                    [{ text: 'OK' }]
                  );

                  resolve(true);
                } catch (restoreError) {
                  console.error('Error restoring backup:', restoreError);
                  setError(restoreError);
                  
                  Alert.alert(
                    'Restore Failed',
                    'Failed to restore backup. Your existing data remains unchanged.',
                    [{ text: 'OK' }]
                  );

                  resolve(false);
                }
              },
            },
          ]
        );
      });
    } catch (err) {
      console.error('Error parsing backup:', err);
      setError(err);
      
      Alert.alert(
        'Invalid Backup',
        'The backup file appears to be corrupted or in an invalid format.',
        [{ text: 'OK' }]
      );

      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Validate backup data
  const validateBackup = useCallback((backupString) => {
    try {
      const backupData = JSON.parse(backupString);
      
      const isValid = (
        backupData &&
        backupData.version &&
        backupData.timestamp &&
        backupData.data &&
        Array.isArray(backupData.data.notes)
      );

      return {
        isValid,
        metadata: backupData.metadata || {},
        timestamp: backupData.timestamp,
        version: backupData.version,
      };
    } catch (err) {
      return {
        isValid: false,
        error: 'Invalid JSON format',
      };
    }
  }, []);

  // Get backup info without restoring
  const getBackupInfo = useCallback((backupString) => {
    try {
      const backupData = JSON.parse(backupString);
      
      return {
        timestamp: backupData.timestamp,
        version: backupData.version,
        notesCount: backupData.metadata?.notesCount || 0,
        favoriteNotesCount: backupData.metadata?.favoriteNotesCount || 0,
        totalWords: backupData.metadata?.totalWords || 0,
        isValid: true,
      };
    } catch (err) {
      return {
        isValid: false,
        error: 'Invalid backup format',
      };
    }
  }, []);

  // Clear all app data
  const clearAllData = useCallback(async () => {
    return new Promise((resolve) => {
      Alert.alert(
        'Clear All Data',
        'This will permanently delete all notes, settings, and preferences. This action cannot be undone.\n\nAre you sure you want to continue?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => resolve(false),
          },
          {
            text: 'Clear All Data',
            style: 'destructive',
            onPress: async () => {
              try {
                setLoading(true);
                setError(null);

                // Clear all stored data
                await storeData(STORAGE_KEYS.NOTES, []);
                await storeData(STORAGE_KEYS.THEME, 'system');
                await storeData(STORAGE_KEYS.USER_PREFERENCES, {});

                Alert.alert(
                  'Data Cleared',
                  'All data has been cleared successfully. Please restart the app.',
                  [{ text: 'OK' }]
                );

                resolve(true);
              } catch (clearError) {
                console.error('Error clearing data:', clearError);
                setError(clearError);
                
                Alert.alert(
                  'Clear Failed',
                  'Failed to clear all data. Please try again.',
                  [{ text: 'OK' }]
                );

                resolve(false);
              } finally {
                setLoading(false);
              }
            },
          },
        ]
      );
    });
  }, []);

  return {
    loading,
    error,
    createBackup,
    restoreFromBackup,
    validateBackup,
    getBackupInfo,
    clearAllData,
  };
};

export default useBackupRestore;
