import { Follow } from '../../domain/entities/Follow';
import { IFollowRepository } from '../../domain/repositories/IFollowRepository';
import { IUserRepository } from '../../domain/repositories/IUserRepository';

export class FollowUserUseCase {
  constructor(
    private followRepository: IFollowRepository,
    private userRepository: IUserRepository
  ) {}

  async execute(followerId: string, followingId: string): Promise<Follow> {
    // Validate both users exist
    const [followerExists, followingExists] = await Promise.all([
      this.userRepository.exists(followerId),
      this.userRepository.exists(followingId)
    ]);

    if (!followerExists) {
      throw new Error('Follower user not found');
    }

    if (!followingExists) {
      throw new Error('Following user not found');
    }

    // Check if already following
    const alreadyFollowing = await this.followRepository.exists(followerId, followingId);
    if (alreadyFollowing) {
      throw new Error('Already following this user');
    }

    // Create and save follow relationship
    const follow = new Follow(followerId, followingId);
    return await this.followRepository.save(follow);
  }
}
