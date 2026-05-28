import { User } from '../entities/User';

export class UserService {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async createUser(data) {
    const user = new User(data);
    if (!user.isValid()) throw new Error('Datos inválidos');
    return this.userRepo.save(user);
  }

  async listUsers() {
    return this.userRepo.findAll();
  }

  async getUser(id) {
    return this.userRepo.findById(id);
  }
}
