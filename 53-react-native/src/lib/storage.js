import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = '@tasks';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export async function getTasks() {
  try {
    const json = await AsyncStorage.getItem(TASKS_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.error('Error reading tasks:', e);
    return [];
  }
}

export async function saveTasks(tasks) {
  try {
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error('Error saving tasks:', e);
  }
}

export async function addTask(taskData) {
  const tasks = await getTasks();
  const task = {
    id: generateId(),
    ...taskData,
  };
  tasks.unshift(task);
  await saveTasks(tasks);
  return task;
}

export async function updateTask(id, updates) {
  const tasks = await getTasks();
  const index = tasks.findIndex((t) => t.id === id);
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updates };
    await saveTasks(tasks);
    return tasks[index];
  }
  return null;
}

export async function deleteTask(id) {
  const tasks = await getTasks();
  const filtered = tasks.filter((t) => t.id !== id);
  await saveTasks(filtered);
}
