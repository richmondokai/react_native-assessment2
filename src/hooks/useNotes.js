import { useState, useEffect, useCallback, useMemo } from 'react';
import useAsyncStorage from './useAsyncStorage';
import { sortByDateDesc } from '../utils/dateHelpers';

/**
 * Custom hook for notes CRUD operations and state management
 * @returns {Object} - Notes state and methods
 */
const useNotes = () => {
  const { 
    value: storedNotes, 
    setValue: setStoredNotes, 
    loading: storageLoading,
    error: storageError,
  } = useAsyncStorage('@notes', []);
  
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load notes from storage
  useEffect(() => {
    if (!storageLoading) {
      try {
        const loadedNotes = Array.isArray(storedNotes) ? storedNotes : [];
        // Sort notes by last updated date (newest first)
        const sortedNotes = sortByDateDesc(loadedNotes, 'updatedAt');
        setNotes(sortedNotes);
        setError(null);
      } catch (err) {
        console.error('Error loading notes:', err);
        setError(err);
        setNotes([]);
      } finally {
        setLoading(false);
      }
    }
  }, [storedNotes, storageLoading]);

  // Timeout fallback - force loading to complete after 2 seconds
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (loading) {
        console.log('Loading timeout - continuing with available notes');
        setLoading(false);
        // Don't reset notes to empty array - use whatever we have
      }
    }, 2000);

    return () => clearTimeout(timeout);
  }, [loading]);

  // Sync storage error
  useEffect(() => {
    if (storageError) {
      setError(storageError);
    }
  }, [storageError]);

  // Helper function to update notes and storage
  const updateNotesAndStorage = useCallback(async (updatedNotes) => {
    try {
      const sortedNotes = sortByDateDesc(updatedNotes, 'updatedAt');
      setNotes(sortedNotes);
      await setStoredNotes(sortedNotes);
      setError(null);
      return true;
    } catch (err) {
      console.error('Error updating notes storage:', err);
      setError(err);
      return false;
    }
  }, [setStoredNotes]);

  // Generate unique note ID
  const generateNoteId = () => {
    return `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  // Validate note data
  const validateNote = (noteData) => {
    if (!noteData || typeof noteData !== 'object') {
      throw new Error('Invalid note data');
    }
    
    if (!noteData.title && !noteData.content) {
      throw new Error('Note must have either a title or content');
    }
    
    return true;
  };

  // Create new note
  const addNote = useCallback(async (noteData) => {
    try {
      validateNote(noteData);
      
      const now = new Date().toISOString();
      const newNote = {
        id: generateNoteId(),
        title: noteData.title?.trim() || 'Untitled Note',
        content: noteData.content?.trim() || '',
        tags: Array.isArray(noteData.tags) ? noteData.tags : [],
        isFavorite: Boolean(noteData.isFavorite),
        createdAt: now,
        updatedAt: now,
        wordCount: (noteData.content || '').split(/\s+/).filter(word => word.length > 0).length,
        characterCount: (noteData.content || '').length,
      };

      const updatedNotes = [newNote, ...notes];
      const success = await updateNotesAndStorage(updatedNotes);
      
      return success ? newNote : null;
    } catch (err) {
      console.error('Error adding note:', err);
      setError(err);
      return null;
    }
  }, [notes, updateNotesAndStorage]);

  // Update existing note
  const updateNote = useCallback(async (noteId, updates) => {
    try {
      if (!noteId) {
        throw new Error('Note ID is required');
      }

      const noteIndex = notes.findIndex(note => note.id === noteId);
      if (noteIndex === -1) {
        throw new Error('Note not found');
      }

      const existingNote = notes[noteIndex];
      const now = new Date().toISOString();
      
      const updatedNote = {
        ...existingNote,
        ...updates,
        id: noteId, // Ensure ID cannot be changed
        updatedAt: now,
      };

      // Recalculate word and character counts if content changed
      if (updates.content !== undefined) {
        updatedNote.wordCount = updates.content.split(/\s+/).filter(word => word.length > 0).length;
        updatedNote.characterCount = updates.content.length;
      }

      const updatedNotes = [...notes];
      updatedNotes[noteIndex] = updatedNote;
      
      const success = await updateNotesAndStorage(updatedNotes);
      
      return success ? updatedNote : null;
    } catch (err) {
      console.error('Error updating note:', err);
      setError(err);
      return null;
    }
  }, [notes, updateNotesAndStorage]);

  // Delete note
  const deleteNote = useCallback(async (noteId) => {
    try {
      if (!noteId) {
        throw new Error('Note ID is required');
      }

      const noteExists = notes.some(note => note.id === noteId);
      if (!noteExists) {
        throw new Error('Note not found');
      }

      const updatedNotes = notes.filter(note => note.id !== noteId);
      const success = await updateNotesAndStorage(updatedNotes);
      
      return success;
    } catch (err) {
      console.error('Error deleting note:', err);
      setError(err);
      return false;
    }
  }, [notes, updateNotesAndStorage]);

  // Toggle favorite status
  const toggleFavorite = useCallback(async (noteId) => {
    try {
      const note = notes.find(n => n.id === noteId);
      if (!note) {
        throw new Error('Note not found');
      }

      return await updateNote(noteId, { isFavorite: !note.isFavorite });
    } catch (err) {
      console.error('Error toggling favorite:', err);
      setError(err);
      return null;
    }
  }, [notes, updateNote]);

  // Duplicate note
  const duplicateNote = useCallback(async (noteId) => {
    try {
      const note = notes.find(n => n.id === noteId);
      if (!note) {
        throw new Error('Note not found');
      }

      const duplicatedNote = {
        title: `${note.title} (Copy)`,
        content: note.content,
        tags: [...note.tags],
        isFavorite: false, // Don't duplicate favorite status
      };

      return await addNote(duplicatedNote);
    } catch (err) {
      console.error('Error duplicating note:', err);
      setError(err);
      return null;
    }
  }, [notes, addNote]);

  // Get note by ID
  const getNoteById = useCallback((noteId) => {
    return notes.find(note => note.id === noteId) || null;
  }, [notes]);

  // Export notes as JSON
  const exportNotes = useCallback((format = 'json') => {
    try {
      if (format === 'json') {
        return JSON.stringify(notes, null, 2);
      } else if (format === 'text') {
        return notes.map(note => 
          `Title: ${note.title}\n` +
          `Content: ${note.content}\n` +
          `Tags: ${note.tags.join(', ')}\n` +
          `Created: ${new Date(note.createdAt).toLocaleString()}\n` +
          `Updated: ${new Date(note.updatedAt).toLocaleString()}\n` +
          `${'='.repeat(50)}\n`
        ).join('\n');
      }
      
      return null;
    } catch (err) {
      console.error('Error exporting notes:', err);
      setError(err);
      return null;
    }
  }, [notes]);

  // Clear all notes
  const clearAllNotes = useCallback(async () => {
    try {
      const success = await updateNotesAndStorage([]);
      return success;
    } catch (err) {
      console.error('Error clearing notes:', err);
      setError(err);
      return false;
    }
  }, [updateNotesAndStorage]);

  // Get notes statistics - memoized to prevent recalculation on each render
  const stats = useMemo(() => {
    const favoriteNotes = notes.filter(note => note.isFavorite);
    const totalWords = notes.reduce((sum, note) => sum + (note.wordCount || 0), 0);
    const totalCharacters = notes.reduce((sum, note) => sum + (note.characterCount || 0), 0);
    
    const allTags = notes.flatMap(note => note.tags || []);
    const uniqueTags = [...new Set(allTags)];

    return {
      totalNotes: notes.length,
      favoriteNotes: favoriteNotes.length,
      totalWords,
      totalCharacters,
      uniqueTags: uniqueTags.length,
      averageWordsPerNote: notes.length > 0 ? Math.round(totalWords / notes.length) : 0,
    };
  }, [notes]);

  return {
    // State
    notes,
    loading: loading || storageLoading,
    error,
    
    // CRUD operations
    addNote,
    updateNote,
    deleteNote,
    duplicateNote,
    getNoteById,
    
    // Specialized operations
    toggleFavorite,
    clearAllNotes,
    exportNotes,
    
    // Computed values
    favoriteNotes: notes.filter(note => note.isFavorite),
    stats, // Use memoized stats
    
    // Utilities
    hasNotes: notes.length > 0,
    isEmpty: notes.length === 0,
    isReady: !loading && !storageLoading,
  };
};

export default useNotes;
