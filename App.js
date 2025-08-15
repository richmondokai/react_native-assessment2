import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Alert,
  Modal,
  Share,
  TouchableOpacity,
} from 'react-native';

// Custom hooks
import { useTheme } from './src/context/ThemeContext';
import useNotes from './src/hooks/useNotes';
import useSearch from './src/hooks/useSearch';

// Components
import SearchBar from './src/components/SearchBar';
import NoteCard from './src/components/NoteCard';
import NoteEditor from './src/components/NoteEditor';
import ThemeToggle from './src/components/ThemeToggle';
import LoadingSpinner from './src/components/LoadingSpinner';
import EmptyState from './src/components/EmptyState';
import FloatingActionButton from './src/components/FloatingActionButton';
import SettingsModal from './src/components/SettingsModal';

// Styles
import { spacing, fontSize, fontWeight } from './src/styles/themes';

/**
 * Main Notes Application Component
 */
const App = () => {
  // Theme management
  const { colors, isDark } = useTheme();

  // Notes management
  const {
    notes,
    loading: notesLoading,
    error: notesError,
    addNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    exportNotes,
    stats,
    isReady: notesReady,
  } = useNotes();

  // Search and filtering
  const {
    searchTerm,
    setSearchTerm,
    results: filteredNotes,
    clearSearch,
    setSorting,
    sortBy,
    sortOrder,
    toggleSortOrder,
    stats: searchStats,
  } = useSearch(notes, {
    searchFields: ['title', 'content', 'tags'],
    debounceDelay: 300,
  });

  // UI state
  const [showEditor, setShowEditor] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  // Get all unique tags for tag selector
  const allTags = notes.reduce((tags, note) => {
    note.tags?.forEach(tag => {
      if (!tags.includes(tag)) {
        tags.push(tag);
      }
    });
    return tags;
  }, []);

  const styles = createStyles(colors);
  
  // Debug theme colors - only log once
  useEffect(() => {
    console.log('App.js - Theme changed - isDark:', isDark);
    console.log('App.js - colors.background:', colors?.background);
    console.log('App.js - colors.text:', colors?.text);
  }, [isDark, colors?.background, colors?.text]);

  // Handle creating new note
  const handleCreateNote = () => {
    setEditingNote(null);
    setShowEditor(true);
  };

  // Handle editing existing note
  const handleEditNote = (note) => {
    setEditingNote(note);
    setShowEditor(true);
  };

  // Handle saving note (create or update)
  const handleSaveNote = async (noteData) => {
    try {
      let result;
      
      if (editingNote) {
        // Update existing note
        result = await updateNote(editingNote.id, noteData);
      } else {
        // Create new note
        result = await addNote(noteData);
      }

      if (result) {
        // First hide the editor
        setShowEditor(false);
        
        // Then use requestAnimationFrame to ensure UI updates before state changes
        // This helps prevent UI interaction issues after saving
        requestAnimationFrame(() => {
          // Use setTimeout as an additional safeguard
          setTimeout(() => {
            setEditingNote(null);
          }, 100);
        });
      } else {
        Alert.alert(
          'Save Error',
          'Failed to save note. Please try again.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error saving note:', error);
      Alert.alert(
        'Save Error',
        'An unexpected error occurred while saving.',
        [{ text: 'OK' }]
      );
    }
  };

  // Handle canceling editor
  const handleCancelEdit = () => {
    // First hide the editor
    setShowEditor(false);
    
    // Then use requestAnimationFrame to ensure UI updates before state changes
    requestAnimationFrame(() => {
      // Use setTimeout as an additional safeguard
      setTimeout(() => {
        setEditingNote(null);
      }, 100);
    });
  };

  // Handle deleting note
  const handleDeleteNote = async (noteId) => {
    const success = await deleteNote(noteId);
    if (!success) {
      Alert.alert(
        'Delete Error',
        'Failed to delete note. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  // Handle toggling favorite
  const handleToggleFavorite = async (noteId) => {
    const result = await toggleFavorite(noteId);
    if (!result) {
      Alert.alert(
        'Error',
        'Failed to update favorite status. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  // Handle long press on note card
  const handleNoteLongPress = (note) => {
    Alert.alert(
      note.title || 'Note Options',
      'Choose an action',
      [
        {
          text: 'Edit',
          onPress: () => handleEditNote(note),
        },
        {
          text: 'Duplicate',
          onPress: () => handleDuplicateNote(note),
        },
        {
          text: 'Share',
          onPress: () => handleShareNote(note),
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => handleDeleteNote(note.id),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  // Handle duplicating note
  const handleDuplicateNote = async (note) => {
    const duplicatedNote = {
      title: `${note.title} (Copy)`,
      content: note.content,
      tags: [...(note.tags || [])],
    };
    
    const result = await addNote(duplicatedNote);
    if (!result) {
      Alert.alert(
        'Duplicate Error',
        'Failed to duplicate note. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  // Handle sharing note
  const handleShareNote = async (note) => {
    try {
      const shareContent = `${note.title}\n\n${note.content}`;
      await Share.share({
        message: shareContent,
        title: note.title,
      });
    } catch (error) {
      console.error('Error sharing note:', error);
    }
  };

  // Handle exporting all notes
  const handleExportNotes = () => {
    Alert.alert(
      'Export Notes',
      'Choose export format',
      [
        {
          text: 'JSON',
          onPress: () => shareExport('json'),
        },
        {
          text: 'Text',
          onPress: () => shareExport('text'),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  // Share exported notes
  const shareExport = async (format) => {
    try {
      const exportedData = exportNotes(format);
      if (exportedData) {
        await Share.share({
          message: exportedData,
          title: `Notes Export (${format.toUpperCase()})`,
        });
      }
    } catch (error) {
      console.error('Error exporting notes:', error);
      Alert.alert(
        'Export Error',
        'Failed to export notes. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  // Render individual note card
  const renderNoteCard = ({ item: note }) => (
    <NoteCard
      note={note}
      onPress={handleEditNote}
      onLongPress={handleNoteLongPress}
      onDelete={handleDeleteNote}
      onToggleFavorite={handleToggleFavorite}
    />
  );

  // Render header
  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <Text style={styles.headerTitle}>Notes</Text>
        <ThemeToggle showLabel={false} />
      </View>
      
      {/* Search bar */}
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onClear={clearSearch}
        placeholder="Search notes..."
      />
      
      {/* Stats and controls */}
      <View style={styles.headerStats}>
        <Text style={styles.statsText}>
          {searchStats.hasSearch 
            ? `${searchStats.filteredItems} of ${searchStats.totalItems} notes`
            : `${stats.totalNotes} notes${stats.favoriteNotes > 0 ? `, ${stats.favoriteNotes} favorites` : ''}`
          }
        </Text>
        
        {notes.length > 0 && (
          <View style={styles.headerActions}>
            <TouchableOpacity 
              onPress={handleExportNotes}
              activeOpacity={0.6}
              delayPressIn={0}
            >
              <Text style={styles.actionButton}>Export</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => setShowSettings(true)}
              activeOpacity={0.6}
              delayPressIn={0}
            >
              <Text style={styles.actionButton}>Settings</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );

  // Add a loading timeout effect to prevent infinite loading
  const [forceReady, setForceReady] = useState(false);
  
  useEffect(() => {
    // Force app to continue after 5 seconds even if loading
    const timeoutId = setTimeout(() => {
      if (notesLoading || !notesReady) {
        console.log('App loading timeout - forcing ready state');
        setForceReady(true);
      }
    }, 5000);
    
    return () => clearTimeout(timeoutId);
  }, [notesLoading, notesReady]);
  
  // Show loading state, but only if not forced ready
  if ((notesLoading || !notesReady) && !forceReady) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar 
          barStyle={isDark ? 'light-content' : 'dark-content'} 
          backgroundColor={colors.background}
        />
        <LoadingSpinner text="Loading your notes..." />
      </SafeAreaView>
    );
  }

  // Show error state
  if (notesError) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar 
          barStyle={isDark ? 'light-content' : 'dark-content'} 
          backgroundColor={colors.background}
        />
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
          <Text style={styles.errorText}>
            Failed to load your notes. Please try restarting the app.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'} 
        backgroundColor={colors.background}
      />
      
      {/* Header is always rendered separately to avoid re-rendering issues */}
      {renderHeader()}
      
      {/* Main content */}
      <View style={styles.content}>
        {filteredNotes.length > 0 ? (
          <FlatList
            data={filteredNotes}
            renderItem={renderNoteCard}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            windowSize={10}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <EmptyState
              title={searchStats.hasSearch ? 'No matching notes' : 'No notes yet'}
              subtitle={
                searchStats.hasSearch 
                  ? 'Try adjusting your search terms'
                  : 'Create your first note to get started'
              }
              actionText={searchStats.hasSearch ? 'Clear Search' : 'Create Note'}
              onAction={searchStats.hasSearch ? clearSearch : handleCreateNote}
              icon={searchStats.hasSearch ? '🔍' : '📝'}
            />
          </View>
        )}
      </View>

      {/* Floating Action Button */}
      <FloatingActionButton
        onPress={handleCreateNote}
        accessibilityLabel="Create new note"
      />

      {/* Note Editor Modal */}
      <Modal
        visible={showEditor}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={handleCancelEdit}
        transparent={false}
        hardwareAccelerated={true}
      >
        <NoteEditor
          note={editingNote}
          onSave={handleSaveNote}
          onCancel={handleCancelEdit}
          availableTags={allTags}
          autoFocus={!editingNote}
        />
      </Modal>

      {/* Settings Modal */}
      <SettingsModal
        visible={showSettings}
        onClose={() => setShowSettings(false)}
        notesStats={stats}
      />
    </SafeAreaView>
  );
};

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    marginTop: spacing.md,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.background,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingTop: spacing.sm,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  statsText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
  headerActions: {
    flexDirection: 'row',
  },
  actionButton: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: fontWeight.medium,
    marginLeft: spacing.md,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  errorTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  errorText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: fontSize.md * 1.4,
  },
});

export default App;
