import { Tweet } from '../entities/Tweet';

export interface ITweetRepository {
  save(tweet: Tweet): Promise<Tweet>;
  findById(id: string): Promise<Tweet | null>;
  findByUserId(userId: string): Promise<Tweet[]>;
  findByUserIds(userIds: string[], limit?: number): Promise<Tweet[]>;
}
