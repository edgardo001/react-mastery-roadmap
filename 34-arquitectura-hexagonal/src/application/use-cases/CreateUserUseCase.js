import { User } from '../../domain/entities/User';

export class CreateUserUseCase {
  constructor(userRepo, emailService) {
    this.userRepo = userRepo;
    this.emailService = emailService;
  }

  async execute(data) {
    const user = new User(data);
    if (!user.isValid()) throw new Error('Datos inválidos');
    const saved = await this.userRepo.save(user);
    await this.emailService.sendWelcome(saved.email);
    return saved;
  }
}
