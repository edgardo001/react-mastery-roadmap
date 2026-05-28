function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

let users = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: `Usuario ${i + 1}`,
  email: `usuario${i + 1}@example.com`,
  role: ['admin', 'editor', 'viewer'][Math.floor(Math.random() * 3)],
  status: ['active', 'inactive'][Math.floor(Math.random() * 2)],
  createdAt: new Date(2024, 0, 1 + i).toISOString().split('T')[0],
}));
let nextId = 26;

export async function fetchUsers() {
  await delay(300);
  return { data: [...users], total: users.length };
}

export async function fetchUserById(id) {
  await delay(200);
  return { data: users.find(u => u.id === Number(id)) };
}

export async function createUser(userData) {
  await delay(400);
  const newUser = { ...userData, id: nextId++, createdAt: new Date().toISOString().split('T')[0] };
  users.unshift(newUser);
  return { data: newUser };
}

export async function updateUser(id, userData) {
  await delay(300);
  const index = users.findIndex(u => u.id === Number(id));
  if (index === -1) throw new Error('Usuario no encontrado');
  users[index] = { ...users[index], ...userData };
  return { data: users[index] };
}

export async function deleteUser(id) {
  await delay(200);
  users = users.filter(u => u.id !== Number(id));
  return { success: true };
}
