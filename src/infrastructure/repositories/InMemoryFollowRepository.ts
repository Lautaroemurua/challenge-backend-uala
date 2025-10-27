import { Follow } from '../../domain/entities/Follow';
import { IFollowRepository } from '../../domain/repositories/IFollowRepository';

export class InMemoryFollowRepository implements IFollowRepository {
  private follows: Map<string, Follow> = new Map(); // "followerId:followingId" -> Follow
  private followingIndex: Map<string, Set<string>> = new Map(); // userId -> Set of followingIds (for fast reads)
  private followersIndex: Map<string, Set<string>> = new Map(); // userId -> Set of followerIds

  async save(follow: Follow): Promise<Follow> {
    const key = `${follow.followerId}:${follow.followingId}`;
    this.follows.set(key, follow);
    
    // Update following index (optimized for reads)
    if (!this.followingIndex.has(follow.followerId)) {
      this.followingIndex.set(follow.followerId, new Set());
    }
    this.followingIndex.get(follow.followerId)!.add(follow.followingId);
    
    // Update followers index
    if (!this.followersIndex.has(follow.followingId)) {
      this.followersIndex.set(follow.followingId, new Set());
    }
    this.followersIndex.get(follow.followingId)!.add(follow.followerId);
    
    return follow;
  }

  async exists(followerId: string, followingId: string): Promise<boolean> {
    const key = `${followerId}:${followingId}`;
    return this.follows.has(key);
  }

  async getFollowing(userId: string): Promise<string[]> {
    const following = this.followingIndex.get(userId);
    return following ? Array.from(following) : [];
  }

  async getFollowers(userId: string): Promise<string[]> {
    const followers = this.followersIndex.get(userId);
    return followers ? Array.from(followers) : [];
  }
}
