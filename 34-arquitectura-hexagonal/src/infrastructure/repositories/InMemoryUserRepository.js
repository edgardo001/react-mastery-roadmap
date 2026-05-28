export class InMemoryUserRepository {
  constructor() {
    this.users = [];
    this.nextId = 1;
  }

  async findAll() {
    return [...this.users];
  }

  async findById(id) {
    return this.users.find(u => u.id === id) || null;
  }

  async save(user) {
    const created = { ...user, id: user.id || this.nextId++ };
    this.users.push(created);
    return created;
  }
}
