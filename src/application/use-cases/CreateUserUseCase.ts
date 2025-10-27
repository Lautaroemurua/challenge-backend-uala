import { v4 as uuidv4 } from 'uuid';
import { User } from '../../domain/entities/User';
import { IUserRepository } from '../../domain/repositories/IUserRepository';

export class CreateUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(username: string): Promise<User> {
    if (!username || username.trim().length === 0) {
      throw new Error('Username cannot be empty');
    }

    const user = new User(uuidv4(), username.trim());
    return await this.userRepository.save(user);
  }
}
