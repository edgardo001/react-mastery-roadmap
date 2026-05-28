import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { addTask } from '../lib/storage';
import { useTheme } from '../theme';

const PRIORITIES = [
  { label: 'Baja', value: 'low', color: '#4CAF50' },
  { label: 'Media', value: 'medium', color: '#FF9800' },
  { label: 'Alta', value: 'high', color: '#F44336' },
];

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);
  const navigation = useNavigation();
  const { theme } = useTheme();

  const handleSave = async () => {
    const trimmed = title.trim();
    if (!trimmed) {
      Alert.alert('Validación', 'El título es obligatorio');
      return;
    }

    setSaving(true);
    try {
      await addTask({
        title: trimmed,
        description: description.trim(),
        priority,
        dueDate: dueDate.trim() || new Date().toISOString().split('T')[0],
        completed: false,
        createdAt: new Date().toISOString(),
      });
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar la tarea');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.label, { color: theme.text }]}>Título *</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
        value={title}
        onChangeText={setTitle}
        placeholder="¿Qué necesitas hacer?"
        placeholderTextColor={theme.textMuted}
      />

      <Text style={[styles.label, { color: theme.text }]}>Descripción</Text>
      <TextInput
        style={[styles.input, styles.textArea, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
        value={description}
        onChangeText={setDescription}
        placeholder="Descripción opcional"
        placeholderTextColor={theme.textMuted}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />

      <Text style={[styles.label, { color: theme.text }]}>Prioridad</Text>
      <View style={styles.priorityRow}>
        {PRIORITIES.map((p) => (
          <Pressable
            key={p.value}
            onPress={() => setPriority(p.value)}
            style={[
              styles.priorityButton,
              {
                backgroundColor: priority === p.value ? p.color : theme.card,
                borderColor: p.color,
              },
            ]}
          >
            <Text
              style={[
                styles.priorityText,
                { color: priority === p.value ? '#fff' : p.color },
              ]}
            >
              {p.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={[styles.label, { color: theme.text }]}>Fecha límite</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
        value={dueDate}
        onChangeText={setDueDate}
        placeholder="YYYY-MM-DD"
        placeholderTextColor={theme.textMuted}
      />

      <Pressable
        onPress={handleSave}
        disabled={saving}
        style={[
          styles.saveButton,
          { backgroundColor: theme.primary },
          saving && styles.saving,
        ]}
      >
        <Text style={styles.saveText}>{saving ? 'Guardando...' : 'Guardar Tarea'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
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
  saveButton: {
    marginTop: 32,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  saving: {
    opacity: 0.6,
  },
});
