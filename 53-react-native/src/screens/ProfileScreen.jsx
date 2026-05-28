import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  Share,
  ScrollView,
} from 'react-native';
import { getTasks, saveTasks } from '../lib/storage';
import { useTheme, themes } from '../theme';

export default function ProfileScreen() {
  const [clearing, setClearing] = useState(false);
  const { theme, mode, toggleTheme } = useTheme();

  const handleClearAll = () => {
    Alert.alert(
      'Eliminar todas las tareas',
      '¿Estás seguro? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar todo',
          style: 'destructive',
          onPress: async () => {
            setClearing(true);
            await saveTasks([]);
            setClearing(false);
            Alert.alert('Listo', 'Todas las tareas han sido eliminadas');
          },
        },
      ]
    );
  };

  const handleExport = async () => {
    try {
      const tasks = await getTasks();
      const json = JSON.stringify(tasks, null, 2);
      await Share.share({
        message: json,
        title: 'Tareas exportadas',
      });
    } catch (e) {
      Alert.alert('Error', 'No se pudieron exportar las tareas');
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>App Info</Text>
          <Text style={[styles.infoRow, { color: theme.textSecondary }]}>
            Nombre: ReactNativeApp
          </Text>
          <Text style={[styles.infoRow, { color: theme.textSecondary }]}>
            Versión: 1.0.0
          </Text>
          <Text style={[styles.infoRow, { color: theme.textSecondary }]}>
            Framework: React Native + Expo
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Tema</Text>
          <View style={styles.themeRow}>
            <Text style={[styles.themeLabel, { color: theme.text }]}>
              Modo {mode === 'light' ? 'Claro' : 'Oscuro'}
            </Text>
            <Pressable
              onPress={toggleTheme}
              style={[styles.toggleButton, { backgroundColor: theme.primary }]}
            >
              <Text style={styles.toggleText}>
                {mode === 'light' ? '🌙 Oscuro' : '☀️ Claro'}
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Datos</Text>
          <Pressable
            onPress={handleExport}
            style={[styles.actionButton, { backgroundColor: theme.secondary }]}
          >
            <Text style={styles.actionText}>📤 Exportar tareas como JSON</Text>
          </Pressable>
          <Pressable
            onPress={handleClearAll}
            disabled={clearing}
            style={[styles.actionButton, styles.dangerButton]}
          >
            <Text style={styles.actionText}>
              {clearing ? 'Eliminando...' : '🗑️ Eliminar todas las tareas'}
            </Text>
          </Pressable>
        </View>
      </View>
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
  card: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  infoRow: {
    fontSize: 14,
    marginBottom: 6,
  },
  themeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  themeLabel: {
    fontSize: 16,
  },
  toggleButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  toggleText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  actionButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  dangerButton: {
    backgroundColor: '#F44336',
  },
});
