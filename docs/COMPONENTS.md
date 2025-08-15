# Component Documentation

This document provides detailed documentation for all components used in the NotesApp application, including props, usage examples, and implementation details.

## Table of Contents

1. [NoteCard](#notecard)
2. [NoteEditor](#noteeditor)
3. [SearchBar](#searchbar)
4. [ThemeToggle](#themetoggle)
5. [FloatingActionButton](#floatingactionbutton)
6. [EmptyState](#emptystate)
7. [LoadingSpinner](#loadingspinner)
8. [TagSelector](#tagselector)
9. [SettingsModal](#settingsmodal)

---

## NoteCard

A component that displays an individual note with title, content preview, tags, and action buttons.

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| note | Object | Yes | - | Note object with id, title, content, tags, etc. |
| onPress | Function | Yes | - | Function called when card is pressed |
| onLongPress | Function | No | - | Function called on long press |
| onDelete | Function | Yes | - | Function to delete the note |
| onToggleFavorite | Function | Yes | - | Function to toggle favorite status |
| style | Object/Array | No | - | Additional styles to apply |
| showSwipeActions | Boolean | No | true | Whether to show swipe actions |

### Usage Example

```jsx
import NoteCard from '../components/NoteCard';

function NotesList() {
  const handlePress = (note) => {
    // Open note editor
    console.log('Note pressed:', note.id);
  };
  
  const handleDelete = (noteId) => {
    // Delete note
    console.log('Delete note:', noteId);
  };
  
  const handleToggleFavorite = (noteId) => {
    // Toggle favorite status
    console.log('Toggle favorite:', noteId);
  };
  
  return (
    <NoteCard
      note={{
        id: '123',
        title: 'Meeting Notes',
        content: 'Discuss project timeline and deliverables',
        tags: ['work', 'meeting'],
        isFavorite: true,
        updatedAt: '2023-05-15T10:30:00Z',
        wordCount: 5
      }}
      onPress={handlePress}
      onDelete={handleDelete}
      onToggleFavorite={handleToggleFavorite}
      style={{ marginHorizontal: 16 }}
    />
  );
}
```

### Implementation Details

- Uses `memo` for performance optimization
- Implements touch interactions with optimized response times
- Displays note metadata (date, word count)
- Shows favorite indicator when note is favorited
- Truncates long content for preview
- Handles tag display with overflow indicator

---

## NoteEditor

A component for creating and editing notes with title, content, and tags.

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| note | Object | No | null | Note object to edit (null for new note) |
| onSave | Function | Yes | - | Function called when note is saved |
| onCancel | Function | Yes | - | Function called when editing is canceled |
| availableTags | Array | No | [] | Array of available tags to select from |
| autoFocus | Boolean | No | true | Whether to auto-focus title input |
| style | Object/Array | No | - | Additional styles to apply |

### Usage Example

```jsx
import NoteEditor from '../components/NoteEditor';

function EditScreen() {
  const handleSave = (noteData) => {
    // Save note data
    console.log('Save note:', noteData);
  };
  
  const handleCancel = () => {
    // Cancel editing
    console.log('Cancel editing');
  };
  
  return (
    <NoteEditor
      note={{
        id: '123',
        title: 'Meeting Notes',
        content: 'Discuss project timeline and deliverables',
        tags: ['work', 'meeting']
      }}
      onSave={handleSave}
      onCancel={handleCancel}
      availableTags={['work', 'personal', 'meeting', 'idea']}
    />
  );
}
```

### Implementation Details

- Tracks changes to detect unsaved modifications
- Implements auto-focus for new notes
- Provides word and character count statistics
- Validates input before saving
- Confirms before discarding changes
- Integrates with TagSelector for tag management

---

## SearchBar

A component for searching notes with debounced input and clear button.

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| searchTerm | String | Yes | - | Current search term |
| onSearchChange | Function | Yes | - | Function called when search term changes |
| onClear | Function | Yes | - | Function called when search is cleared |
| placeholder | String | No | 'Search...' | Placeholder text |
| style | Object/Array | No | - | Additional styles to apply |

### Usage Example

```jsx
import SearchBar from '../components/SearchBar';

function SearchScreen() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const handleClear = () => {
    setSearchTerm('');
  };
  
  return (
    <SearchBar
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      onClear={handleClear}
      placeholder="Search notes..."
      style={{ marginHorizontal: 16 }}
    />
  );
}
```

### Implementation Details

- Implements clear button that appears when search has input
- Uses TextInput with optimized props
- Styled based on current theme
- Includes search icon for visual clarity
- Handles focus and blur states

---

## ThemeToggle

A component for toggling between light and dark themes.

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| style | Object/Array | No | - | Additional styles to apply |
| showLabel | Boolean | No | true | Whether to show theme label |

### Usage Example

```jsx
import ThemeToggle from '../components/ThemeToggle';

function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Notes</Text>
      <ThemeToggle showLabel={false} />
    </View>
  );
}
```

### Implementation Details

- Uses ThemeContext to access theme state
- Implements animated toggle switch UI
- Shows sun/moon icons for visual clarity
- Optional text label indicating current theme
- Optimized touch response with zero delay

---

## FloatingActionButton

A floating action button component for primary actions like creating a new note.

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| onPress | Function | Yes | - | Function called when button is pressed |
| icon | String | No | '+' | Button icon |
| style | Object/Array | No | - | Additional styles to apply |
| disabled | Boolean | No | false | Whether button is disabled |
| accessibilityLabel | String | No | 'Add new note' | Accessibility label |

### Usage Example

```jsx
import FloatingActionButton from '../components/FloatingActionButton';

function NotesScreen() {
  const handleCreateNote = () => {
    // Create new note
    console.log('Create new note');
  };
  
  return (
    <View style={styles.container}>
      <Text>Notes List</Text>
      <FloatingActionButton 
        onPress={handleCreateNote}
        icon="+"
        accessibilityLabel="Create new note"
      />
    </View>
  );
}
```

### Implementation Details

- Fixed position in bottom-right corner
- Uses elevation and shadow for 3D effect
- Customizable icon
- Handles disabled state
- Optimized touch response with zero delay

---

## EmptyState

A component for displaying empty state messages with optional action button.

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| title | String | No | 'No notes yet' | Main title text |
| subtitle | String | No | 'Create your first note to get started' | Subtitle text |
| actionText | String | No | 'Create Note' | Action button text |
| onAction | Function | No | - | Function called when action button is pressed |
| icon | String | No | '📝' | Icon to display |
| style | Object/Array | No | - | Additional styles to apply |

### Usage Example

```jsx
import EmptyState from '../components/EmptyState';

function EmptyNotesList() {
  const handleCreateNote = () => {
    // Create new note
    console.log('Create new note');
  };
  
  return (
    <EmptyState
      title="No notes yet"
      subtitle="Create your first note to get started"
      actionText="Create Note"
      onAction={handleCreateNote}
      icon="📝"
    />
  );
}
```

### Implementation Details

- Centered layout with icon, title, subtitle
- Optional action button
- Styled based on current theme
- Adapts to different use cases (empty search, no notes)

---

## LoadingSpinner

A component for displaying loading states.

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| text | String | No | 'Loading...' | Loading text |
| size | String | No | 'large' | Size of spinner ('small' or 'large') |
| style | Object/Array | No | - | Additional styles to apply |

### Usage Example

```jsx
import LoadingSpinner from '../components/LoadingSpinner';

function LoadingScreen() {
  return (
    <LoadingSpinner
      text="Loading your notes..."
      size="large"
      style={{ flex: 1 }}
    />
  );
}
```

### Implementation Details

- Uses ActivityIndicator for native spinner
- Optional loading text
- Centered layout
- Styled based on current theme

---

## TagSelector

A component for selecting and managing tags for notes.

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| selectedTags | Array | Yes | - | Array of currently selected tags |
| onTagsChange | Function | Yes | - | Function called when tags change |
| availableTags | Array | No | [] | Array of available tags to select from |
| placeholder | String | No | 'Add tags...' | Placeholder text |
| style | Object/Array | No | - | Additional styles to apply |

### Usage Example

```jsx
import TagSelector from '../components/TagSelector';

function TagsScreen() {
  const [selectedTags, setSelectedTags] = useState(['work']);
  const availableTags = ['work', 'personal', 'idea', 'important'];
  
  return (
    <TagSelector
      selectedTags={selectedTags}
      onTagsChange={setSelectedTags}
      availableTags={availableTags}
      placeholder="Add tags..."
      style={{ marginTop: 16 }}
    />
  );
}
```

### Implementation Details

- Displays selected tags as chips
- Allows adding new tags
- Shows suggestions from available tags
- Handles tag removal
- Prevents duplicate tags

---

## SettingsModal

A modal component for displaying app settings and statistics.

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| visible | Boolean | Yes | - | Whether modal is visible |
| onClose | Function | Yes | - | Function called when modal is closed |
| notesStats | Object | No | {} | Notes statistics object |

### Usage Example

```jsx
import SettingsModal from '../components/SettingsModal';

function App() {
  const [showSettings, setShowSettings] = useState(false);
  const notesStats = {
    totalNotes: 10,
    favoriteNotes: 3,
    totalWords: 500,
    totalCharacters: 2500
  };
  
  return (
    <>
      <Button 
        title="Settings" 
        onPress={() => setShowSettings(true)} 
      />
      
      <SettingsModal
        visible={showSettings}
        onClose={() => setShowSettings(false)}
        notesStats={notesStats}
      />
    </>
  );
}
```

### Implementation Details

- Modal with slide-up animation
- Displays app statistics
- Includes theme toggle
- Provides app information
- Close button to dismiss modal

---

## Best Practices for Using Components

1. **Consistent Props**: Use consistent prop naming across components
2. **Prop Types**: Document and validate prop types
3. **Default Props**: Provide sensible defaults for optional props
4. **Error Handling**: Handle edge cases and errors gracefully
5. **Accessibility**: Ensure components are accessible
6. **Performance**: Use memo and other optimizations for heavy components
7. **Styling**: Use dynamic styles based on theme

## Troubleshooting Common Issues

### Rendering Issues

- **Component Not Rendering**: Check if conditional rendering is preventing display
- **Styling Problems**: Verify theme context is available
- **Layout Issues**: Check flex properties and container styles

### Interaction Issues

- **Button Not Responding**: Verify onPress handler is properly defined
- **Delayed Response**: Check if performance optimizations are applied
- **Touch Area Too Small**: Add hitSlop to increase touch area

### State Issues

- **State Not Updating**: Verify state update functions are called
- **Stale Props**: Check if component needs to be memoized
- **Missing Updates**: Ensure dependencies array is complete in useEffect

---

**For more information, see the implementation files in the `src/components` directory.**
