let nextId = 3;
const mockUsers = [
  { id: 1, name: 'Ana García', email: 'ana@test.com', role: 'admin' },
  { id: 2, name: 'Carlos López', email: 'carlos@test.com', role: 'user' },
];

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

export class UserRepository {
  async findAll() {
    await delay(300);
    return [...mockUsers];
  }

  async findById(id) {
    await delay(200);
    return mockUsers.find(u => u.id === id) || null;
  }

  async save(user) {
    await delay(300);
    const created = { ...user, id: user.id || nextId++ };
    mockUsers.push(created);
    return created;
  }

  async update(id, data) {
    await delay(200);
    const idx = mockUsers.findIndex(u => u.id === id);
    if (idx === -1) throw new Error('Usuario no encontrado');
    mockUsers[idx] = { ...mockUsers[idx], ...data };
    return mockUsers[idx];
  }

  async delete(id) {
    await delay(200);
    const idx = mockUsers.findIndex(u => u.id === id);
    if (idx === -1) throw new Error('Usuario no encontrado');
    mockUsers.splice(idx, 1);
  }
}

export const userRepository = new UserRepository();
