import { CreateTweetUseCase } from '../src/application/use-cases/CreateTweetUseCase';
import { InMemoryTweetRepository } from '../src/infrastructure/repositories/InMemoryTweetRepository';
import { InMemoryUserRepository } from '../src/infrastructure/repositories/InMemoryUserRepository';
import { User } from '../src/domain/entities/User';

describe('CreateTweetUseCase', () => {
  let createTweetUseCase: CreateTweetUseCase;
  let tweetRepository: InMemoryTweetRepository;
  let userRepository: InMemoryUserRepository;

  beforeEach(() => {
    tweetRepository = new InMemoryTweetRepository();
    userRepository = new InMemoryUserRepository();
    createTweetUseCase = new CreateTweetUseCase(tweetRepository, userRepository);
  });

  it('should create a tweet successfully', async () => {
    // Arrange
    const user = new User('user-1', 'testuser');
    await userRepository.save(user);

    // Act
    const tweet = await createTweetUseCase.execute(user.id, 'Hello World!');

    // Assert
    expect(tweet).toBeDefined();
    expect(tweet.userId).toBe(user.id);
    expect(tweet.content).toBe('Hello World!');
    expect(tweet.id).toBeDefined();
  });

  it('should throw error if user does not exist', async () => {
    // Act & Assert
    await expect(
      createTweetUseCase.execute('non-existent-user', 'Hello')
    ).rejects.toThrow('User not found');
  });

  it('should throw error if tweet exceeds max length', async () => {
    // Arrange
    const user = new User('user-1', 'testuser');
    await userRepository.save(user);
    const longContent = 'a'.repeat(281);

    // Act & Assert
    await expect(
      createTweetUseCase.execute(user.id, longContent)
    ).rejects.toThrow('exceeds maximum length');
  });

  it('should throw error if tweet is empty', async () => {
    // Arrange
    const user = new User('user-1', 'testuser');
    await userRepository.save(user);

    // Act & Assert
    await expect(
      createTweetUseCase.execute(user.id, '')
    ).rejects.toThrow('cannot be empty');
  });
});
