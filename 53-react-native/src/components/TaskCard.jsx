import React, { useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  PanResponder,
} from 'react-native';
import PriorityBadge from './PriorityBadge';
import { useTheme } from '../theme';

export default function TaskCard({ task, onPress, onDelete }) {
  const translateX = useRef(new Animated.Value(0)).current;
  const { theme } = useTheme();

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 10,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0) {
          translateX.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -100) {
          Animated.timing(translateX, {
            toValue: -300,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            onDelete && onDelete();
          });
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.wrapper}>
      <View style={[styles.deleteBackground, { backgroundColor: theme.error }]}>
        <Text style={styles.deleteIcon}>🗑️</Text>
      </View>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            transform: [{ translateX }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <Pressable onPress={onPress} style={styles.pressable}>
          <View style={styles.topRow}>
            <Text
              style={[
                styles.title,
                { color: theme.text },
                task.completed && styles.completed,
              ]}
              numberOfLines={1}
            >
              {task.completed ? '✓ ' : ''}{task.title}
            </Text>
            <PriorityBadge priority={task.priority} />
          </View>
          {task.description ? (
            <Text
              style={[styles.description, { color: theme.textSecondary }]}
              numberOfLines={2}
            >
              {task.description}
            </Text>
          ) : null}
          <Text style={[styles.date, { color: theme.textMuted }]}>
            {task.dueDate || 'Sin fecha'}
          </Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  deleteBackground: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  deleteIcon: {
    fontSize: 24,
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
  },
  pressable: {
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  completed: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
  },
});
