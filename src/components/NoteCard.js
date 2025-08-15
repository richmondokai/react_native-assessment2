import React, { memo } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity,
  StyleSheet,
  Alert 
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getRelativeTime } from '../utils/dateHelpers';
import { spacing, fontSize, fontWeight, borderRadius, shadows } from '../styles/themes';

/**
 * NoteCard component for displaying individual notes
 */
const NoteCard = memo(({
  note,
  onPress,
  onLongPress,
  onDelete,
  onToggleFavorite,
  style,
  showSwipeActions = true,
}) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const handleDelete = () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(note.id),
        },
      ]
    );
  };

  const handleToggleFavorite = () => {
    onToggleFavorite(note.id);
  };

  const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  const renderTags = () => {
    if (!note.tags || note.tags.length === 0) return null;

    return (
      <View style={styles.tagsContainer}>
        {note.tags.slice(0, 3).map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
        {note.tags.length > 3 && (
          <View style={styles.tag}>
            <Text style={styles.tagText}>+{note.tags.length - 3}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={() => onPress(note)}
      onLongPress={() => onLongPress && onLongPress(note)}
      activeOpacity={0.6}
      delayPressIn={0}
      accessibilityLabel={`Note: ${note.title}`}
      accessibilityHint="Tap to edit, long press for more options"
    >
      <View style={styles.content}>
        {/* Header with title and favorite button */}
        <View style={styles.header}>
          <Text 
            style={styles.title} 
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {note.title || 'Untitled Note'}
          </Text>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleToggleFavorite}
            activeOpacity={0.5}
            delayPressIn={0}
            accessibilityLabel={note.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            accessibilityRole="button"
          >
            <Text style={[
              styles.favoriteIcon, 
              note.isFavorite && styles.favoriteIconActive
            ]}>
              {note.isFavorite ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content preview */}
        {note.content && (
          <Text 
            style={styles.contentText} 
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {truncateText(note.content, 150)}
          </Text>
        )}

        {/* Tags */}
        {renderTags()}

        {/* Footer with metadata */}
        <View style={styles.footer}>
          <View style={styles.metadata}>
            <Text style={styles.date}>
              {getRelativeTime(note.updatedAt)}
            </Text>
            <Text style={styles.wordCount}>
              {note.wordCount || 0} words
            </Text>
          </View>

          {/* Action buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleDelete}
              activeOpacity={0.5}
              delayPressIn={0}
              accessibilityLabel="Delete note"
              accessibilityRole="button"
            >
              <Text style={styles.deleteIcon}>🗑</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Favorite indicator */}
      {note.isFavorite && (
        <View style={styles.favoriteIndicator} />
      )}
    </TouchableOpacity>
  );
});

const createStyles = (colors) => StyleSheet.create({
  container: {
    backgroundColor: colors.noteCard,
    borderWidth: 1,
    borderColor: colors.noteCardBorder,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
    ...shadows.sm,
  },
  content: {
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.text,
    marginRight: spacing.sm,
    lineHeight: fontSize.lg * 1.3,
  },
  favoriteButton: {
    padding: spacing.xs,
    marginTop: -spacing.xs,
    marginRight: -spacing.xs,
  },
  favoriteIcon: {
    fontSize: fontSize.lg,
    color: colors.textSecondary,
  },
  favoriteIconActive: {
    color: colors.favoriteIcon,
  },
  contentText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: fontSize.md * 1.4,
    marginBottom: spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.sm,
  },
  tag: {
    backgroundColor: colors.surfaceVariant,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  tagText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metadata: {
    flex: 1,
  },
  date: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
    marginBottom: spacing.xs,
  },
  wordCount: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: spacing.xs,
    marginTop: -spacing.xs,
    marginLeft: spacing.md,
    marginRight: -spacing.xs,
  },
  deleteIcon: {
    fontSize: fontSize.lg,
    color: colors.deleteIcon,
  },
  favoriteIndicator: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 4,
    height: '100%',
    backgroundColor: colors.favoriteIcon,
  },
});

NoteCard.displayName = 'NoteCard';

export default NoteCard;