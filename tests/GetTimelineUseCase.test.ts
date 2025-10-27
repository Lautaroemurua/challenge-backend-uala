import { GetTimelineUseCase } from '../src/application/use-cases/GetTimelineUseCase';
import { CreateTweetUseCase } from '../src/application/use-cases/CreateTweetUseCase';
import { FollowUserUseCase } from '../src/application/use-cases/FollowUserUseCase';
import { InMemoryTweetRepository } from '../src/infrastructure/repositories/InMemoryTweetRepository';
import { InMemoryFollowRepository } from '../src/infrastructure/repositories/InMemoryFollowRepository';
import { InMemoryUserRepository } from '../src/infrastructure/repositories/InMemoryUserRepository';
import { User } from '../src/domain/entities/User';

describe('GetTimelineUseCase', () => {
  let getTimelineUseCase: GetTimelineUseCase;
  let createTweetUseCase: CreateTweetUseCase;
  let followUserUseCase: FollowUserUseCase;
  let tweetRepository: InMemoryTweetRepository;
  let followRepository: InMemoryFollowRepository;
  let userRepository: InMemoryUserRepository;

  beforeEach(() => {
    tweetRepository = new InMemoryTweetRepository();
    followRepository = new InMemoryFollowRepository();
    userRepository = new InMemoryUserRepository();
    
    getTimelineUseCase = new GetTimelineUseCase(tweetRepository, followRepository, userRepository);
    createTweetUseCase = new CreateTweetUseCase(tweetRepository, userRepository);
    followUserUseCase = new FollowUserUseCase(followRepository, userRepository);
  });

  it('should return timeline with tweets from followed users', async () => {
    // Arrange
    const alice = new User('user-1', 'alice');
    const bob = new User('user-2', 'bob');
    const charlie = new User('user-3', 'charlie');
    
    await userRepository.save(alice);
    await userRepository.save(bob);
    await userRepository.save(charlie);

    // Alice follows Bob and Charlie
    await followUserUseCase.execute(alice.id, bob.id);
    await followUserUseCase.execute(alice.id, charlie.id);

    // Bob and Charlie tweet
    await createTweetUseCase.execute(bob.id, 'Hello from Bob');
    await createTweetUseCase.execute(charlie.id, 'Hello from Charlie');
    await createTweetUseCase.execute(bob.id, 'Another tweet from Bob');

    // Act
    const timeline = await getTimelineUseCase.execute(alice.id);

    // Assert
    expect(timeline).toHaveLength(3);
    expect(timeline[0].content).toBe('Another tweet from Bob'); // Most recent first
    // The order of the next two might vary, so we just check they exist
    const contents = timeline.map(t => t.content);
    expect(contents).toContain('Hello from Bob');
    expect(contents).toContain('Hello from Charlie');
  });

  it('should return empty timeline if user follows no one', async () => {
    // Arrange
    const alice = new User('user-1', 'alice');
    await userRepository.save(alice);

    // Act
    const timeline = await getTimelineUseCase.execute(alice.id);

    // Assert
    expect(timeline).toHaveLength(0);
  });

  it('should throw error if user does not exist', async () => {
    // Act & Assert
    await expect(
      getTimelineUseCase.execute('non-existent')
    ).rejects.toThrow('User not found');
  });

  it('should respect the limit parameter', async () => {
    // Arrange
    const alice = new User('user-1', 'alice');
    const bob = new User('user-2', 'bob');
    
    await userRepository.save(alice);
    await userRepository.save(bob);
    await followUserUseCase.execute(alice.id, bob.id);

    // Bob creates multiple tweets
    for (let i = 0; i < 10; i++) {
      await createTweetUseCase.execute(bob.id, `Tweet ${i}`);
    }

    // Act
    const timeline = await getTimelineUseCase.execute(alice.id, 5);

    // Assert
    expect(timeline).toHaveLength(5);
  });
});
