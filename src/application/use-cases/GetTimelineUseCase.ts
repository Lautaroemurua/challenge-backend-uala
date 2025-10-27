import { Tweet } from '../../domain/entities/Tweet';
import { IFollowRepository } from '../../domain/repositories/IFollowRepository';
import { ITweetRepository } from '../../domain/repositories/ITweetRepository';
import { IUserRepository } from '../../domain/repositories/IUserRepository';

export class GetTimelineUseCase {
  constructor(
    private tweetRepository: ITweetRepository,
    private followRepository: IFollowRepository,
    private userRepository: IUserRepository
  ) {}

  async execute(userId: string, limit: number = 50): Promise<Tweet[]> {
    // Validate user exists
    const userExists = await this.userRepository.exists(userId);
    if (!userExists) {
      throw new Error('User not found');
    }

    // Get list of users that this user follows
    const following = await this.followRepository.getFollowing(userId);

    if (following.length === 0) {
      return [];
    }

    // Fetch tweets from followed users (optimized for reads)
    return await this.tweetRepository.findByUserIds(following, limit);
  }
}
