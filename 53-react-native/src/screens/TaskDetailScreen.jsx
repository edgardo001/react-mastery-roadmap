import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
  Switch,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { getTasks, updateTask, deleteTask } from '../lib/storage';
import PriorityBadge from '../components/PriorityBadge';
import { useTheme } from '../theme';

const PRIORITIES = [
  { label: 'Baja', value: 'low', color: '#4CAF50' },
  { label: 'Media', value: 'medium', color: '#FF9800' },
  { label: 'Alta', value: 'high', color: '#F44336' },
];

export default function TaskDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { taskId } = route.params;
  const { theme } = useTheme();

  const [task, setTask] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPriority, setEditPriority] = useState('medium');
  const [editDueDate, setEditDueDate] = useState('');

  useEffect(() => {
    loadTask();
  }, [taskId]);

  const loadTask = async () => {
    const tasks = await getTasks();
    const found = tasks.find((t) => t.id === taskId);
    if (found) {
      setTask(found);
      setEditTitle(found.title);
      setEditDescription(found.description || '');
      setEditPriority(found.priority);
      setEditDueDate(found.dueDate || '');
    }
  };

  const handleToggleComplete = async (value) => {
    await updateTask(taskId, { completed: value });
    if (value) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    await loadTask();
  };

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) {
      Alert.alert('Validación', 'El título es obligatorio');
      return;
    }
    await updateTask(taskId, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      priority: editPriority,
      dueDate: editDueDate,
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setEditing(false);
    await loadTask();
  };

  const handleDelete = () => {
    Alert.alert('Eliminar tarea', '¿Estás seguro? Esta acción no se puede deshacer.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          await deleteTask(taskId);
          navigation.goBack();
        },
      },
    ]);
  };

  if (!task) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.textMuted }}>Cargando...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <View style={styles.completeRow}>
          <Text style={[styles.completeLabel, { color: theme.text }]}>
            {task.completed ? 'Completada' : 'Pendiente'}
          </Text>
          <Switch
            value={task.completed}
            onValueChange={handleToggleComplete}
            trackColor={{ false: theme.border, true: '#4CAF50' }}
            thumbColor={task.completed ? '#fff' : '#f4f3f4'}
          />
        </View>

        {editing ? (
          <>
            <Text style={[styles.label, { color: theme.text }]}>Título</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
              value={editTitle}
              onChangeText={setEditTitle}
            />

            <Text style={[styles.label, { color: theme.text }]}>Descripción</Text>
            <TextInput
              style={[styles.input, styles.textArea, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
              value={editDescription}
              onChangeText={setEditDescription}
              multiline
              textAlignVertical="top"
            />

            <Text style={[styles.label, { color: theme.text }]}>Prioridad</Text>
            <View style={styles.priorityRow}>
              {PRIORITIES.map((p) => (
                <Pressable
                  key={p.value}
                  onPress={() => setEditPriority(p.value)}
                  style={[
                    styles.priorityButton,
                    {
                      backgroundColor: editPriority === p.value ? p.color : theme.card,
                      borderColor: p.color,
                    },
                  ]}
                >
                  <Text style={[styles.priorityText, { color: editPriority === p.value ? '#fff' : p.color }]}>
                    {p.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.label, { color: theme.text }]}>Fecha límite</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
              value={editDueDate}
              onChangeText={setEditDueDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={theme.textMuted}
            />

            <Pressable
              onPress={handleSaveEdit}
              style={[styles.button, { backgroundColor: theme.primary }]}
            >
              <Text style={styles.buttonText}>Guardar Cambios</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={[styles.title, { color: theme.text }]}>{task.title}</Text>
            {task.description ? (
              <Text style={[styles.description, { color: theme.textSecondary }]}>
                {task.description}
              </Text>
            ) : null}

            <View style={styles.metaRow}>
              <PriorityBadge priority={task.priority} />
              <Text style={[styles.date, { color: theme.textMuted }]}>
                {task.dueDate}
              </Text>
            </View>

            <Text style={[styles.createdAt, { color: theme.textMuted }]}>
              Creada: {new Date(task.createdAt).toLocaleDateString()}
            </Text>

            <Pressable
              onPress={() => setEditing(true)}
              style={[styles.button, { backgroundColor: theme.secondary }]}
            >
              <Text style={styles.buttonText}>Editar</Text>
            </Pressable>
          </>
        )}

        <Pressable
          onPress={handleDelete}
          style={[styles.button, styles.deleteButton]}
        >
          <Text style={styles.deleteText}>Eliminar Tarea</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  completeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  completeLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
  },
  createdAt: {
    fontSize: 12,
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  textArea: {
    minHeight: 100,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  deleteButton: {
    backgroundColor: '#F44336',
  },
  deleteText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
