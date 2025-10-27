import { FollowUserUseCase } from '../src/application/use-cases/FollowUserUseCase';
import { InMemoryFollowRepository } from '../src/infrastructure/repositories/InMemoryFollowRepository';
import { InMemoryUserRepository } from '../src/infrastructure/repositories/InMemoryUserRepository';
import { User } from '../src/domain/entities/User';

describe('FollowUserUseCase', () => {
  let followUserUseCase: FollowUserUseCase;
  let followRepository: InMemoryFollowRepository;
  let userRepository: InMemoryUserRepository;

  beforeEach(() => {
    followRepository = new InMemoryFollowRepository();
    userRepository = new InMemoryUserRepository();
    followUserUseCase = new FollowUserUseCase(followRepository, userRepository);
  });

  it('should follow a user successfully', async () => {
    // Arrange
    const user1 = new User('user-1', 'alice');
    const user2 = new User('user-2', 'bob');
    await userRepository.save(user1);
    await userRepository.save(user2);

    // Act
    const follow = await followUserUseCase.execute(user1.id, user2.id);

    // Assert
    expect(follow).toBeDefined();
    expect(follow.followerId).toBe(user1.id);
    expect(follow.followingId).toBe(user2.id);
  });

  it('should throw error if follower does not exist', async () => {
    // Arrange
    const user2 = new User('user-2', 'bob');
    await userRepository.save(user2);

    // Act & Assert
    await expect(
      followUserUseCase.execute('non-existent', user2.id)
    ).rejects.toThrow('Follower user not found');
  });

  it('should throw error if following user does not exist', async () => {
    // Arrange
    const user1 = new User('user-1', 'alice');
    await userRepository.save(user1);

    // Act & Assert
    await expect(
      followUserUseCase.execute(user1.id, 'non-existent')
    ).rejects.toThrow('Following user not found');
  });

  it('should throw error if already following', async () => {
    // Arrange
    const user1 = new User('user-1', 'alice');
    const user2 = new User('user-2', 'bob');
    await userRepository.save(user1);
    await userRepository.save(user2);
    await followUserUseCase.execute(user1.id, user2.id);

    // Act & Assert
    await expect(
      followUserUseCase.execute(user1.id, user2.id)
    ).rejects.toThrow('Already following this user');
  });

  it('should throw error if user tries to follow themselves', async () => {
    // Arrange
    const user1 = new User('user-1', 'alice');
    await userRepository.save(user1);

    // Act & Assert
    await expect(
      followUserUseCase.execute(user1.id, user1.id)
    ).rejects.toThrow('cannot follow themselves');
  });
});
