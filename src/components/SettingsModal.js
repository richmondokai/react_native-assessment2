import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import useBackupRestore from '../hooks/useBackupRestore';
import ThemeToggle from './ThemeToggle';
import { spacing, fontSize, fontWeight, borderRadius } from '../styles/themes';

/**
 * Settings modal component
 */
const SettingsModal = ({ visible, onClose, notesStats }) => {
  const { colors } = useTheme();
  const { createBackup, clearAllData, loading } = useBackupRestore();
  const [exportLoading, setExportLoading] = useState(false);

  const styles = createStyles(colors);

  const handleExportBackup = async () => {
    try {
      setExportLoading(true);
      const backupData = await createBackup();
      
      if (backupData) {
        const { Share } = require('react-native');
        await Share.share({
          message: backupData,
          title: 'Notes App Backup',
        });
      } else {
        Alert.alert('Export Failed', 'Could not create backup data.');
      }
    } catch (error) {
      Alert.alert('Export Error', 'Failed to export backup.');
    } finally {
      setExportLoading(false);
    }
  };

  const handleClearData = async () => {
    await clearAllData();
  };

  const settingsItems = [
    {
      title: 'Appearance',
      component: (
        <View style={styles.themeSection}>
          <Text style={styles.sectionLabel}>Theme</Text>
          <ThemeToggle />
        </View>
      ),
    },
    {
      title: 'Data Management',
      items: [
        {
          label: 'Export Backup',
          onPress: handleExportBackup,
          loading: exportLoading,
          description: 'Export all your notes and settings',
        },
        {
          label: 'Clear All Data',
          onPress: handleClearData,
          loading: loading,
          destructive: true,
          description: 'Permanently delete all notes and settings',
        },
      ],
    },
    {
      title: 'Statistics',
      component: (
        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Notes</Text>
            <Text style={styles.statValue}>{notesStats?.totalNotes || 0}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Favorite Notes</Text>
            <Text style={styles.statValue}>{notesStats?.favoriteNotes || 0}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Words</Text>
            <Text style={styles.statValue}>{notesStats?.totalWords || 0}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Unique Tags</Text>
            <Text style={styles.statValue}>{notesStats?.uniqueTags || 0}</Text>
          </View>
        </View>
      ),
    },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            accessibilityLabel="Close settings"
            accessibilityRole="button"
          >
            <Text style={styles.closeButtonText}>Done</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {settingsItems.map((section, index) => (
            <View key={index} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              
              {section.component && section.component}
              
              {section.items && section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={[
                    styles.settingItem,
                    item.destructive && styles.destructiveItem,
                  ]}
                  onPress={item.onPress}
                  disabled={item.loading}
                  accessibilityLabel={item.label}
                  accessibilityRole="button"
                >
                  <View style={styles.settingItemContent}>
                    <Text style={[
                      styles.settingItemLabel,
                      item.destructive && styles.destructiveLabel,
                    ]}>
                      {item.loading ? 'Loading...' : item.label}
                    </Text>
                    {item.description && (
                      <Text style={styles.settingItemDescription}>
                        {item.description}
                      </Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))}

          {/* App Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <View style={styles.appInfo}>
              <Text style={styles.appName}>Notes App</Text>
              <Text style={styles.appVersion}>Version 1.0.0</Text>
              <Text style={styles.appDescription}>
                A comprehensive note-taking app built with React Native,
                featuring advanced state management and modern UI design.
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  headerTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  closeButton: {
    padding: spacing.sm,
  },
  closeButtonText: {
    fontSize: fontSize.md,
    color: colors.primary,
    fontWeight: fontWeight.medium,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  themeSection: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  sectionLabel: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  settingItem: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
  },
  destructiveItem: {
    backgroundColor: colors.surface,
  },
  settingItemContent: {
    padding: spacing.md,
  },
  settingItemLabel: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  destructiveLabel: {
    color: colors.error,
  },
  settingItemDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  statsSection: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  statLabel: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  statValue: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.text,
  },
  appInfo: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
  },
  appName: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  appVersion: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  appDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: fontSize.sm * 1.4,
  },
});

export default SettingsModal;
