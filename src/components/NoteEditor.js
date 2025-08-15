import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet,
  ScrollView,
  Alert,
  Keyboard 
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import TagSelector from './TagSelector';
import { spacing, fontSize, fontWeight, borderRadius } from '../styles/themes';

/**
 * NoteEditor component for creating and editing notes
 */
const NoteEditor = ({ 
  note = null, 
  onSave, 
  onCancel, 
  availableTags = [],
  autoFocus = true,
  style 
}) => {
  const { colors, isDark } = useTheme();
  const titleInputRef = useRef(null);
  const contentInputRef = useRef(null);

  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [tags, setTags] = useState(note?.tags || []);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const styles = createStyles(colors, isDark);

  // Track changes
  useEffect(() => {
    const originalTitle = note?.title || '';
    const originalContent = note?.content || '';
    const originalTags = note?.tags || [];

    const titleChanged = title !== originalTitle;
    const contentChanged = content !== originalContent;
    const tagsChanged = JSON.stringify(tags.sort()) !== JSON.stringify(originalTags.sort());

    setHasChanges(titleChanged || contentChanged || tagsChanged);
  }, [title, content, tags, note]);

  // Auto-focus title input for new notes
  useEffect(() => {
    if (autoFocus && !note && titleInputRef.current) {
      setTimeout(() => {
        titleInputRef.current?.focus();
      }, 100);
    }
  }, [autoFocus, note]);

  const handleSave = async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert(
        'Empty Note',
        'Please add a title or content before saving.',
        [{ text: 'OK' }]
      );
      return;
    }

    setIsSaving(true);

    try {
      const noteData = {
        title: title.trim(),
        content: content.trim(),
        tags: tags.filter(tag => tag.trim()),
      };

      await onSave(noteData);
    } catch (error) {
      Alert.alert(
        'Save Error',
        'Failed to save note. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (hasChanges) {
      Alert.alert(
        'Discard Changes',
        'You have unsaved changes. Are you sure you want to discard them?',
        [
          {
            text: 'Keep Editing',
            style: 'cancel',
          },
          {
            text: 'Discard',
            style: 'destructive',
            onPress: onCancel,
          },
        ]
      );
    } else {
      onCancel();
    }
  };

  const getWordCount = () => {
    return content.split(/\s+/).filter(word => word.length > 0).length;
  };

  const getCharacterCount = () => {
    return content.length;
  };

  return (
    <View style={[styles.container, style]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={handleCancel}
          disabled={isSaving}
          accessibilityLabel="Cancel editing"
          accessibilityRole="button"
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {note ? 'Edit Note' : 'New Note'}
        </Text>

        <TouchableOpacity
          style={[styles.saveButton, !hasChanges && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={!hasChanges || isSaving}
          accessibilityLabel="Save note"
          accessibilityRole="button"
        >
          <Text style={[
            styles.saveButtonText, 
            !hasChanges && styles.saveButtonTextDisabled
          ]}>
            {isSaving ? 'Saving...' : 'Save'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Title Input */}
        <TextInput
          ref={titleInputRef}
          style={styles.titleInput}
          value={title}
          onChangeText={setTitle}
          placeholder="Note title..."
          placeholderTextColor={colors.placeholder}
          multiline
          textAlignVertical="top"
          maxLength={100}
          returnKeyType="next"
          onSubmitEditing={() => contentInputRef.current?.focus()}
          accessibilityLabel="Note title"
        />

        {/* Content Input */}
        <TextInput
          ref={contentInputRef}
          style={styles.contentInput}
          value={content}
          onChangeText={setContent}
          placeholder="Start writing your note..."
          placeholderTextColor={colors.placeholder}
          multiline
          textAlignVertical="top"
          scrollEnabled={false}
          accessibilityLabel="Note content"
        />

        {/* Tags */}
        <TagSelector
          selectedTags={tags}
          onTagsChange={setTags}
          availableTags={availableTags}
          placeholder="Add tags..."
          style={styles.tagSelector}
        />

        {/* Statistics */}
        <View style={styles.statistics}>
          <Text style={styles.statText}>
            {getWordCount()} words • {getCharacterCount()} characters
          </Text>
          {note && (
            <Text style={styles.statText}>
              Created: {new Date(note.createdAt).toLocaleDateString()}
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const createStyles = (colors, isDarkMode) => StyleSheet.create({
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
  cancelButton: {
    padding: spacing.sm,
  },
  cancelButtonText: {
    fontSize: fontSize.md,
    color: isDarkMode ? colors.textSecondary : colors.error,
    fontWeight: fontWeight.medium,
  },
  headerTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    color: colors.text,
  },
  saveButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.md,
  },
  saveButtonDisabled: {
    backgroundColor: colors.disabled,
  },
  saveButtonText: {
    fontSize: fontSize.sm,
    color: colors.onPrimary,
    fontWeight: fontWeight.medium,
  },
  saveButtonTextDisabled: {
    color: colors.surface,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  titleInput: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.lg,
    minHeight: 60,
    lineHeight: fontSize.xxl * 1.2,
  },
  contentInput: {
    fontSize: fontSize.md,
    color: colors.text,
    lineHeight: fontSize.md * 1.5,
    minHeight: 200,
    marginBottom: spacing.lg,
  },
  tagSelector: {
    marginBottom: spacing.lg,
  },
  statistics: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
});

export default NoteEditor;
