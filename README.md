# Notes App - React Native Assessment

A comprehensive notes application built with React Native, demonstrating advanced state management, custom hooks, and persistent storage capabilities.

## 🎯 Project Overview

This Notes Application showcases mastery of React Native development with emphasis on:
- Advanced state management using React hooks
- Custom hook architecture for reusable logic
- Persistent data storage with AsyncStorage
- Modern UI/UX with theme support
- Comprehensive feature set for note-taking

## ✨ Features

### Core Functionality
- ✅ **Create Notes**: Add new notes with title, content, and tags
- ✅ **Edit Notes**: Modify existing notes with real-time updates
- ✅ **Delete Notes**: Remove notes with confirmation dialogs
- ✅ **Search & Filter**: Find notes by title, content, or tags
- ✅ **Tag Management**: Organize notes with customizable tags
- ✅ **Favorites**: Mark important notes as favorites

### Data Management
- ✅ **Persistent Storage**: All data saved to AsyncStorage
- ✅ **Data Validation**: Input validation and error handling
- ✅ **Export/Import**: Export notes as JSON or text format
- ✅ **Offline-First**: Works completely offline

### User Experience
- ✅ **Dark/Light Theme**: Toggle between themes with system detection
- ✅ **Search Debouncing**: Optimized search with 300ms debounce
- ✅ **Real-time Stats**: Word count, character count, last modified
- ✅ **Loading States**: Proper loading indicators throughout app
- ✅ **Error Handling**: Graceful error states and user feedback
- ✅ **Accessibility**: Full accessibility support with labels and hints

## 🔧 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- React Native development environment
- Android Studio (for Android development)
- Xcode (for iOS development, Mac only)
- Physical device or emulator

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd NotesApp

# Install dependencies
npm install

# Install iOS dependencies (Mac only)
cd ios && pod install && cd ..
```

### Running the App
```bash
# Start Metro bundler
npm start

# Run on Android device/emulator
npm run android

# Run on iOS device/simulator (Mac only)
npm run ios

# Run on physical device
# First, connect your device via USB and enable USB debugging
npm run android -- --device

# Run with specific port if default port is in use
npm start -- --port 8082
```

### Troubleshooting Common Issues
- **Port 8081 already in use**: Use `--port` flag to specify a different port
- **Device not detected**: Ensure USB debugging is enabled and device is authorized
- **Build failures**: Clean project with `cd android && ./gradlew clean && cd ..`
- **AsyncStorage issues**: Check that `@react-native-async-storage/async-storage` is properly installed

## 📁 Project Structure

```
NotesApp/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── NoteCard.js       # Individual note display
│   │   ├── NoteEditor.js     # Note creation/editing
│   │   ├── SearchBar.js      # Search functionality
│   │   ├── TagSelector.js    # Tag management
│   │   ├── ThemeToggle.js    # Theme switching
│   │   ├── LoadingSpinner.js # Loading states
│   │   ├── EmptyState.js     # Empty state displays
│   │   └── FloatingActionButton.js # FAB component
│   ├── context/              # React Context providers
│   │   └── ThemeContext.js   # Theme context provider
│   ├── hooks/                # Custom React hooks
│   │   ├── useAsyncStorage.js # AsyncStorage operations
│   │   ├── useNotes.js       # Notes CRUD operations
│   │   ├── useSearch.js      # Search and filtering
│   │   └── useDebounce.js    # Input debouncing
│   ├── utils/                # Utility functions
│   │   ├── storage.js        # AsyncStorage helpers
│   │   └── dateHelpers.js    # Date formatting utilities
│   └── styles/               # Theme and styling
│       └── themes.js         # Light/dark theme definitions
├── App.js                    # Main application component
├── AppWrapper.js             # App wrapper with ThemeProvider
├── index.js                  # Entry point
└── README.md                 # Documentation
```

## 🧩 Architecture Decisions

### Theme Management
- **Context API**: Implemented using React Context for global theme state
- **System Detection**: Uses `useColorScheme` to detect device theme preference
- **Persistence**: Theme preference saved to AsyncStorage
- **Dynamic Styling**: Components use dynamic styles based on current theme

### Data Flow
1. **User Interaction** → Component Event Handler
2. **Event Handler** → Custom Hook Method
3. **Hook Method** → State Update + AsyncStorage
4. **State Update** → Component Re-render
5. **AsyncStorage** → Persistent Data Layer

### Performance Optimizations
- **React.memo**: Memoized components to prevent unnecessary re-renders
- **useCallback**: Memoized event handlers and functions
- **useMemo**: Memoized computed values and filtered data
- **FlatList**: Efficient list rendering with optimization props
- **Debouncing**: Search input debouncing to reduce operations
- **FastButton Components**: Optimized button interactions for immediate response

### Error Handling
- **Try-Catch Blocks**: Comprehensive error catching in async operations
- **User Feedback**: Alert dialogs for error communication
- **Graceful Degradation**: Fallback values and default states
- **Timeouts**: Safety timeouts to prevent infinite loading states

## 📚 Custom Hooks Documentation

### useAsyncStorage
```javascript
const { 
  value,           // The current value from storage
  setValue,        // Function to update value in storage
  loading,         // Boolean indicating if initial loading is in progress
  error            // Error object if storage operations failed
} = useAsyncStorage(key, initialValue);
```

**Purpose**: Provides a stateful interface to AsyncStorage with automatic loading and error handling.

**Example**:
```javascript
// Store and retrieve user preferences
const { value: userPrefs, setValue: setUserPrefs } = useAsyncStorage('@user_prefs', {});

// Update a specific preference
const updateTheme = (theme) => {
  setUserPrefs({ ...userPrefs, theme });
};
```

### useNotes
```javascript
const {
  notes,           // Array of all notes
  loading,         // Boolean indicating if notes are loading
  error,           // Error object if operations failed
  addNote,         // Function to add a new note
  updateNote,      // Function to update an existing note
  deleteNote,      // Function to delete a note
  toggleFavorite,  // Function to toggle favorite status
  stats,           // Object containing note statistics
  ready            // Boolean indicating if notes are ready to use
} = useNotes();
```

**Purpose**: Provides complete CRUD operations for notes with persistent storage.

**Example**:
```javascript
// Create a new note
const handleSave = async (noteData) => {
  await addNote({
    title: noteData.title,
    content: noteData.content,
    tags: noteData.tags
  });
};

// Toggle favorite status
const handleFavorite = (noteId) => {
  toggleFavorite(noteId);
};
```

### useSearch
```javascript
const {
  searchTerm,       // Current search term
  setSearchTerm,    // Function to update search term
  filteredItems,    // Array of items matching the search
  hasSearch,        // Boolean indicating if search is active
  clearSearch,      // Function to clear the search
  searchStats       // Object containing search statistics
} = useSearch(items, searchConfig);
```

**Purpose**: Provides search functionality with debouncing and configurable fields.

**Example**:
```javascript
// Search notes by title and content
const { filteredNotes, setSearchTerm } = useSearch(notes, {
  fields: ['title', 'content', 'tags'],
  debounce: 300
});

// Update search on user input
const handleSearch = (text) => {
  setSearchTerm(text);
};
```

## 🧱 Component Props Documentation

### NoteCard
```jsx
<NoteCard
  note={noteObject}           // Required: Note object with id, title, content, etc.
  onPress={handlePress}       // Required: Function called when card is pressed
  onLongPress={handleLongPress} // Optional: Function called on long press
  onDelete={handleDelete}     // Required: Function to delete the note
  onToggleFavorite={handleToggleFavorite} // Required: Function to toggle favorite
  style={customStyle}         // Optional: Additional styles
  showSwipeActions={true}     // Optional: Whether to show swipe actions
/>
```

### ThemeToggle
```jsx
<ThemeToggle
  style={customStyle}         // Optional: Additional styles
  showLabel={true}            // Optional: Whether to show the theme label
/>
```

### SearchBar
```jsx
<SearchBar
  searchTerm={searchTerm}     // Required: Current search term
  onSearchChange={handleSearchChange} // Required: Function to handle search changes
  onClear={handleClear}       // Required: Function to clear search
  placeholder="Search notes..." // Optional: Placeholder text
  style={customStyle}         // Optional: Additional styles
/>
```

### FloatingActionButton
```jsx
<FloatingActionButton
  onPress={handlePress}       // Required: Function called when button is pressed
  icon="+"                    // Optional: Button icon (default: '+')
  style={customStyle}         // Optional: Additional styles
  disabled={false}            // Optional: Whether button is disabled
  accessibilityLabel="Add new note" // Optional: Accessibility label
/>
```

## 🏛️ Architecture Decisions Explanation

### Why Context API for Theme Management?
- **Global Access**: Provides theme access throughout the app without prop drilling
- **Performance**: More lightweight than Redux for simple global state
- **Integration**: Easily integrates with React's component lifecycle
- **Simplicity**: Simpler API compared to other state management libraries

### Why Custom Hooks over Component State?
- **Reusability**: Logic can be shared across multiple components
- **Separation of Concerns**: Separates UI from business logic
- **Testability**: Easier to test logic in isolation
- **Maintenance**: Centralizes related logic in one place

### Why AsyncStorage for Persistence?
- **Simplicity**: Easy to use with straightforward API
- **Official Support**: Officially supported React Native storage solution
- **Offline-First**: Perfect for offline-first applications
- **Performance**: Good performance for small to medium datasets

### Why Optimized Button Components?
- **Responsiveness**: Eliminates perceived delay in button interactions
- **User Experience**: Creates a more native-feeling experience
- **Platform Specificity**: Leverages platform-specific optimizations
- **Consistency**: Ensures consistent behavior across the app

---

**Built with ❤️ using React Native**