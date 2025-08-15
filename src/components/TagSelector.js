import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet 
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { spacing, fontSize, fontWeight, borderRadius } from '../styles/themes';

/**
 * TagSelector component for managing note tags
 */
const TagSelector = ({ 
  selectedTags = [], 
  onTagsChange, 
  availableTags = [],
  maxTags = 10,
  placeholder = "Add tags...",
  style,
}) => {
  const { colors } = useTheme();
  const [inputText, setInputText] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const styles = createStyles(colors);

  // Get filtered suggestions based on input
  const suggestions = availableTags.filter(tag => 
    tag.toLowerCase().includes(inputText.toLowerCase()) &&
    !selectedTags.includes(tag) &&
    inputText.length > 0
  );

  const handleAddTag = (tag) => {
    if (!tag.trim()) return;
    
    const trimmedTag = tag.trim();
    
    if (selectedTags.includes(trimmedTag)) return;
    if (selectedTags.length >= maxTags) return;
    
    const newTags = [...selectedTags, trimmedTag];
    onTagsChange(newTags);
    setInputText('');
    setShowSuggestions(false);
  };

  const handleRemoveTag = (tagToRemove) => {
    const newTags = selectedTags.filter(tag => tag !== tagToRemove);
    onTagsChange(newTags);
  };

  const handleInputSubmit = () => {
    if (inputText.trim()) {
      handleAddTag(inputText.trim());
    }
  };

  const renderTag = ({ item: tag }) => (
    <TouchableOpacity
      style={styles.tag}
      onPress={() => handleRemoveTag(tag)}
      accessibilityLabel={`Remove tag ${tag}`}
      accessibilityRole="button"
    >
      <Text style={styles.tagText}>{tag}</Text>
      <Text style={styles.tagRemove}>✕</Text>
    </TouchableOpacity>
  );

  const renderSuggestion = ({ item: tag }) => (
    <TouchableOpacity
      style={styles.suggestion}
      onPress={() => handleAddTag(tag)}
      accessibilityLabel={`Add tag ${tag}`}
      accessibilityRole="button"
    >
      <Text style={styles.suggestionText}>{tag}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, style]}>
      {/* Selected Tags */}
      {selectedTags.length > 0 && (
        <View style={styles.tagsContainer}>
          <FlatList
            data={selectedTags}
            renderItem={renderTag}
            keyExtractor={(item, index) => `${item}-${index}`}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tagsList}
          />
        </View>
      )}

      {/* Input Container */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={(text) => {
            setInputText(text);
            setShowSuggestions(text.length > 0);
          }}
          onSubmitEditing={handleInputSubmit}
          onFocus={() => setShowSuggestions(inputText.length > 0)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          returnKeyType="done"
          maxLength={20}
          accessibilityLabel="Add new tag"
        />
        
        {inputText.length > 0 && (
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleInputSubmit}
            accessibilityLabel="Add tag"
            accessibilityRole="button"
          >
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Tag Count */}
      <Text style={styles.tagCount}>
        {selectedTags.length}/{maxTags} tags
      </Text>

      {/* Suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <View style={styles.suggestionsContainer}>
          <FlatList
            data={suggestions.slice(0, 5)} // Limit to 5 suggestions
            renderItem={renderSuggestion}
            keyExtractor={(item, index) => `suggestion-${item}-${index}`}
            style={styles.suggestionsList}
          />
        </View>
      )}
    </View>
  );
};

const createStyles = (colors) => StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  tagsContainer: {
    marginBottom: spacing.sm,
  },
  tagsList: {
    paddingHorizontal: spacing.xs,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
    marginVertical: spacing.xs,
  },
  tagText: {
    color: colors.onPrimary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    marginRight: spacing.xs,
  },
  tagRemove: {
    color: colors.onPrimary,
    fontSize: fontSize.sm,
    opacity: 0.8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: borderRadius.md,
    backgroundColor: colors.inputBackground,
  },
  input: {
    flex: 1,
    padding: spacing.md,
    fontSize: fontSize.md,
    color: colors.text,
  },
  addButton: {
    padding: spacing.md,
    marginRight: spacing.xs,
  },
  addButtonText: {
    color: colors.primary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  tagCount: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    textAlign: 'right',
  },
  suggestionsContainer: {
    marginTop: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    maxHeight: 150,
  },
  suggestionsList: {
    maxHeight: 150,
  },
  suggestion: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  suggestionText: {
    fontSize: fontSize.md,
    color: colors.text,
  },
});

export default TagSelector;
