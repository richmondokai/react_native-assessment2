import React, { useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Animated, 
  PanGestureHandler,
  Alert 
} from 'react-native';
import { State } from 'react-native-gesture-handler';
import { useTheme } from '../context/ThemeContext';
import NoteCard from './NoteCard';
import { spacing, fontSize, fontWeight, borderRadius } from '../styles/themes';

/**
 * SwipeableNoteCard component with swipe-to-delete functionality
 */
const SwipeableNoteCard = ({ 
  note, 
  onPress, 
  onLongPress, 
  onDelete, 
  onToggleFavorite,
  style 
}) => {
  const { colors } = useTheme();
  const translateX = useRef(new Animated.Value(0)).current;
  const lastOffset = useRef(0);

  const styles = createStyles(colors);

  const handleGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { useNativeDriver: true }
  );

  const handleStateChange = (event) => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
      const { translationX } = event.nativeEvent;
      lastOffset.current += translationX;

      // If swiped more than 50% to the left, trigger delete
      if (translationX < -100) {
        handleSwipeDelete();
      } else {
        // Snap back to original position
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
        lastOffset.current = 0;
      }
    }
  };

  const handleSwipeDelete = () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
          onPress: () => {
            // Snap back to original position
            Animated.spring(translateX, {
              toValue: 0,
              useNativeDriver: true,
            }).start();
            lastOffset.current = 0;
          },
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // Animate out and delete
            Animated.timing(translateX, {
              toValue: -400,
              duration: 300,
              useNativeDriver: true,
            }).start(() => {
              onDelete(note.id);
            });
          },
        },
      ]
    );
  };

  const deleteAction = (
    <Animated.View style={[styles.deleteAction, { transform: [{ translateX }] }]}>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleSwipeDelete}
        accessibilityLabel="Delete note"
        accessibilityRole="button"
      >
        <Text style={styles.deleteIcon}>🗑️</Text>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={[styles.container, style]}>
      {deleteAction}
      
      <PanGestureHandler
        onGestureEvent={handleGestureEvent}
        onHandlerStateChange={handleStateChange}
        activeOffsetX={[-10, 10]}
      >
        <Animated.View
          style={[
            styles.noteCardContainer,
            { transform: [{ translateX }] }
          ]}
        >
          <NoteCard
            note={note}
            onPress={onPress}
            onLongPress={onLongPress}
            onDelete={onDelete}
            onToggleFavorite={onToggleFavorite}
            showSwipeActions={false} // Disable built-in delete button
          />
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

const createStyles = (colors) => StyleSheet.create({
  container: {
    position: 'relative',
    marginBottom: spacing.md,
  },
  noteCardContainer: {
    backgroundColor: colors.background,
  },
  deleteAction: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.deleteIcon,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  deleteButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  deleteIcon: {
    fontSize: fontSize.xl,
    marginBottom: spacing.xs,
  },
  deleteText: {
    color: colors.onPrimary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
});

export default SwipeableNoteCard;
