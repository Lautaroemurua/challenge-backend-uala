import { Follow } from '../entities/Follow';

export interface IFollowRepository {
  save(follow: Follow): Promise<Follow>;
  exists(followerId: string, followingId: string): Promise<boolean>;
  getFollowing(userId: string): Promise<string[]>;
  getFollowers(userId: string): Promise<string[]>;
}
