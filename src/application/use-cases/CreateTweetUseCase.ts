import { v4 as uuidv4 } from 'uuid';
import { Tweet } from '../../domain/entities/Tweet';
import { ITweetRepository } from '../../domain/repositories/ITweetRepository';
import { IUserRepository } from '../../domain/repositories/IUserRepository';

export class CreateTweetUseCase {
  constructor(
    private tweetRepository: ITweetRepository,
    private userRepository: IUserRepository
  ) {}

  async execute(userId: string, content: string): Promise<Tweet> {
    // Validate user exists
    const userExists = await this.userRepository.exists(userId);
    if (!userExists) {
      throw new Error('User not found');
    }

    // Create and save tweet
    const tweet = new Tweet(uuidv4(), userId, content);
    return await this.tweetRepository.save(tweet);
  }
}
