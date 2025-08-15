# Custom Hooks Documentation

This document provides detailed documentation for all custom hooks used in the NotesApp application, including usage examples, parameters, return values, and implementation details.

## Table of Contents

1. [useAsyncStorage](#useasyncstorage)
2. [useNotes](#usenotes)
3. [useSearch](#usesearch)
4. [useDebounce](#usedebounce)
5. [useTheme](#usetheme)

---

## useAsyncStorage

A custom hook that provides a stateful interface to AsyncStorage with automatic loading, error handling, and optimistic updates.

### API

```javascript
const { 
  value,           // The current value from storage
  setValue,        // Function to update value in storage
  loading,         // Boolean indicating if initial loading is in progress
  error,           // Error object if storage operations failed
  ready            // Boolean indicating if the initial load is complete
} = useAsyncStorage(key, initialValue, options);
```

### Parameters

- `key` (string, required): The storage key to use for AsyncStorage
- `initialValue` (any, required): Default value to use if no value exists in storage
- `options` (object, optional):
  - `loadOnMount` (boolean): Whether to load from storage on mount (default: true)
  - `logEnabled` (boolean): Whether to log operations to console (default: false)
  - `loadTimeout` (number): Timeout in ms for loading operation (default: 3000)

### Return Value

- `value` (any): The current value from storage
- `setValue` (function): Function to update value in storage
- `loading` (boolean): Whether the initial load is in progress
- `error` (object): Error object if operations failed
- `ready` (boolean): Whether the initial load is complete

### Example Usage

```javascript
import { useAsyncStorage } from '../hooks/useAsyncStorage';

// Basic usage
function UserPreferences() {
  const { 
    value: preferences, 
    setValue: setPreferences,
    loading
  } = useAsyncStorage('@user_preferences', { theme: 'light', notifications: true });

  const toggleNotifications = () => {
    setPreferences({
      ...preferences,
      notifications: !preferences.notifications
    });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <View>
      <Text>Theme: {preferences.theme}</Text>
      <Switch 
        value={preferences.notifications}
        onValueChange={toggleNotifications}
      />
    </View>
  );
}

// Advanced usage with error handling
function SettingsScreen() {
  const {
    value: settings,
    setValue: setSettings,
    loading,
    error,
    ready
  } = useAsyncStorage('@settings', {}, {
    loadTimeout: 5000,
    logEnabled: __DEV__
  });

  useEffect(() => {
    if (error) {
      Alert.alert(
        'Error Loading Settings',
        'There was a problem loading your settings. Default settings will be used.'
      );
    }
  }, [error]);

  return (
    // Component implementation
  );
}
```

### Implementation Details

- Uses `useState` to track the current value, loading state, and errors
- Uses `useEffect` to load data from AsyncStorage on mount
- Implements optimistic updates for better UX
- Includes error handling with fallback to initial value
- Uses timeout protection to prevent infinite loading states

---

## useNotes

A comprehensive hook for managing notes with CRUD operations, persistent storage, and statistics.

### API

```javascript
const {
  notes,           // Array of all notes
  loading,         // Boolean indicating if notes are loading
  error,           // Error object if operations failed
  ready,           // Boolean indicating if notes are ready to use
  addNote,         // Function to add a new note
  updateNote,      // Function to update an existing note
  deleteNote,      // Function to delete a note
  toggleFavorite,  // Function to toggle favorite status
  stats,           // Object containing note statistics
} = useNotes();
```

### Return Value

- `notes` (array): Array of all notes
- `loading` (boolean): Whether notes are loading
- `error` (object): Error object if operations failed
- `ready` (boolean): Whether notes are ready to use
- `addNote` (function): `(noteData) => Promise<newNote|null>`
- `updateNote` (function): `(id, updates) => Promise<updatedNote|null>`
- `deleteNote` (function): `(id) => Promise<boolean>`
- `toggleFavorite` (function): `(id) => Promise<boolean>`
- `stats` (object): Note statistics (totalNotes, favoriteNotes, etc.)

### Example Usage

```javascript
import { useNotes } from '../hooks/useNotes';

function NotesScreen() {
  const {
    notes,
    loading,
    addNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    stats
  } = useNotes();

  // Create a new note
  const handleCreateNote = async () => {
    const newNote = await addNote({
      title: 'New Note',
      content: 'This is a new note',
      tags: ['personal']
    });
    
    if (newNote) {
      console.log('Note created successfully');
    }
  };

  // Update an existing note
  const handleUpdateNote = async (noteId, updates) => {
    const updatedNote = await updateNote(noteId, updates);
    
    if (updatedNote) {
      console.log('Note updated successfully');
    }
  };

  // Delete a note
  const handleDeleteNote = async (noteId) => {
    const success = await deleteNote(noteId);
    
    if (success) {
      console.log('Note deleted successfully');
    }
  };

  // Toggle favorite status
  const handleToggleFavorite = async (noteId) => {
    await toggleFavorite(noteId);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <View>
      <Text>Total Notes: {stats.totalNotes}</Text>
      <Text>Favorites: {stats.favoriteNotes}</Text>
      
      <FlatList
        data={notes}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => handleUpdateNote(item.id)}
            onDelete={() => handleDeleteNote(item.id)}
            onToggleFavorite={() => handleToggleFavorite(item.id)}
          />
        )}
        keyExtractor={item => item.id}
      />
      
      <FloatingActionButton onPress={handleCreateNote} />
    </View>
  );
}
```

### Implementation Details

- Built on top of `useAsyncStorage` for persistence
- Implements CRUD operations with optimistic updates
- Provides note statistics (total, favorites, word counts)
- Includes validation and error handling
- Uses memoization for performance optimization

---

## useSearch

A hook for searching and filtering items with debounced input and configurable search fields.

### API

```javascript
const {
  searchTerm,       // Current search term
  setSearchTerm,    // Function to update search term
  filteredItems,    // Array of items matching the search
  hasSearch,        // Boolean indicating if search is active
  clearSearch,      // Function to clear the search
  searchStats       // Object containing search statistics
} = useSearch(items, options);
```

### Parameters

- `items` (array, required): Array of items to search through
- `options` (object, optional):
  - `fields` (array): Fields to search within each item (default: ['title', 'content'])
  - `debounce` (number): Debounce delay in ms (default: 300)
  - `minLength` (number): Minimum search term length (default: 1)
  - `caseSensitive` (boolean): Whether search is case-sensitive (default: false)

### Return Value

- `searchTerm` (string): Current search term
- `setSearchTerm` (function): Function to update search term
- `filteredItems` (array): Items matching the search
- `hasSearch` (boolean): Whether search is active
- `clearSearch` (function): Function to clear the search
- `searchStats` (object): Search statistics (totalItems, filteredItems)

### Example Usage

```javascript
import { useSearch } from '../hooks/useSearch';

function SearchableNotesList({ notes }) {
  const {
    searchTerm,
    setSearchTerm,
    filteredItems: filteredNotes,
    hasSearch,
    clearSearch,
    searchStats
  } = useSearch(notes, {
    fields: ['title', 'content', 'tags'],
    debounce: 300
  });

  return (
    <View>
      <SearchBar
        value={searchTerm}
        onChangeText={setSearchTerm}
        onClear={clearSearch}
        placeholder="Search notes..."
      />
      
      {hasSearch && (
        <Text>
          Found {searchStats.filteredItems} of {searchStats.totalItems} notes
        </Text>
      )}
      
      <FlatList
        data={filteredNotes}
        renderItem={({ item }) => <NoteCard note={item} />}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <EmptyState
            title={hasSearch ? 'No matching notes' : 'No notes yet'}
            subtitle={hasSearch ? 'Try adjusting your search' : 'Create your first note'}
          />
        }
      />
    </View>
  );
}
```

### Implementation Details

- Uses `useDebounce` to prevent excessive filtering on each keystroke
- Implements configurable field search with array support
- Provides search statistics for UI feedback
- Uses memoization for performance optimization
- Supports nested object properties in search fields

---

## useDebounce

A utility hook that debounces a value to prevent excessive updates.

### API

```javascript
const debouncedValue = useDebounce(value, delay);
```

### Parameters

- `value` (any, required): The value to debounce
- `delay` (number, optional): Debounce delay in ms (default: 300)

### Return Value

- `debouncedValue` (any): The debounced value

### Example Usage

```javascript
import { useDebounce } from '../hooks/useDebounce';

function SearchInput({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  // Effect runs only when debouncedSearchTerm changes
  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);
  
  return (
    <TextInput
      value={searchTerm}
      onChangeText={setSearchTerm}
      placeholder="Search..."
    />
  );
}
```

### Implementation Details

- Uses `useState` and `useEffect` to implement debouncing
- Cleans up timeout on component unmount or value change
- Simple yet effective performance optimization

---

## useTheme

A hook for managing theme preferences with system detection and persistence.

### API

```javascript
const {
  isDark,          // Boolean indicating if dark mode is active
  colors,          // Object containing theme colors
  toggleTheme,     // Function to toggle between light and dark
  theme            // String indicating current theme ('light' or 'dark')
} = useTheme();
```

### Return Value

- `isDark` (boolean): Whether dark mode is active
- `colors` (object): Theme colors object
- `toggleTheme` (function): Function to toggle between light and dark themes
- `theme` (string): Current theme name ('light' or 'dark')

### Example Usage

```javascript
import { useTheme } from '../context/ThemeContext';

function ThemedComponent() {
  const { isDark, colors, toggleTheme } = useTheme();
  
  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      padding: 16,
    },
    text: {
      color: colors.text,
      fontSize: 16,
    },
    button: {
      backgroundColor: colors.primary,
      padding: 8,
      borderRadius: 4,
    }
  });
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Current theme: {isDark ? 'Dark' : 'Light'}
      </Text>
      
      <TouchableOpacity
        style={styles.button}
        onPress={toggleTheme}
      >
        <Text style={{ color: colors.onPrimary }}>
          Switch to {isDark ? 'Light' : 'Dark'} Theme
        </Text>
      </TouchableOpacity>
    </View>
  );
}
```

### Implementation Details

- Uses React Context for global theme state
- Detects system theme preference with `useColorScheme`
- Persists theme preference in AsyncStorage
- Provides dynamic color palette based on theme
- Listens for system theme changes

---

## Best Practices for Using Custom Hooks

1. **Avoid Nesting Hooks**: Don't nest custom hooks within conditional statements
2. **Destructure Only What You Need**: Only destructure the values you actually use
3. **Handle Loading States**: Always account for loading states in your UI
4. **Error Handling**: Implement proper error handling for async operations
5. **Memoize When Appropriate**: Use `useMemo` and `useCallback` for expensive operations
6. **Clean Up Effects**: Always clean up side effects to prevent memory leaks
7. **Test Your Hooks**: Write tests for custom hooks to ensure reliability

## Troubleshooting Common Issues

### AsyncStorage Issues

- **Data Not Persisting**: Check for errors in the storage operations
- **Initial Load Never Completes**: Check if timeout is too short
- **Stale Data**: Ensure you're using the latest value from the hook

### Theme Issues

- **Theme Not Applying**: Check if ThemeProvider is wrapping your component
- **Theme Not Persisting**: Check AsyncStorage operations in useTheme
- **System Theme Not Detected**: Ensure useColorScheme is working correctly

### Search Issues

- **Search Too Slow**: Increase debounce delay or optimize search algorithm
- **Search Not Finding Items**: Check search fields configuration
- **Empty Results**: Verify search term is being properly processed

### Notes Issues

- **Notes Not Saving**: Check addNote and updateNote operations
- **Notes Not Loading**: Verify AsyncStorage is working correctly
- **Statistics Incorrect**: Check stats calculation in useNotes

---

**For more information, see the implementation files in the `src/hooks` directory.**
