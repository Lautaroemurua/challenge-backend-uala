import { Tweet } from '../../domain/entities/Tweet';
import { ITweetRepository } from '../../domain/repositories/ITweetRepository';

export class InMemoryTweetRepository implements ITweetRepository {
  private tweets: Map<string, Tweet> = new Map();
  private userTweetsIndex: Map<string, string[]> = new Map(); // Optimized for read: userId -> tweetIds sorted by date

  async save(tweet: Tweet): Promise<Tweet> {
    this.tweets.set(tweet.id, tweet);
    
    // Update index for fast reads
    if (!this.userTweetsIndex.has(tweet.userId)) {
      this.userTweetsIndex.set(tweet.userId, []);
    }
    // Insert at the beginning for descending order (newest first)
    this.userTweetsIndex.get(tweet.userId)!.unshift(tweet.id);
    
    return tweet;
  }

  async findById(id: string): Promise<Tweet | null> {
    return this.tweets.get(id) || null;
  }

  async findByUserId(userId: string): Promise<Tweet[]> {
    const tweetIds = this.userTweetsIndex.get(userId) || [];
    return tweetIds
      .map(id => this.tweets.get(id)!)
      .filter(tweet => tweet !== undefined);
  }

  async findByUserIds(userIds: string[], limit: number = 50): Promise<Tweet[]> {
    // Optimized merge: collect all tweets from followed users
    const allTweets: Tweet[] = [];
    
    for (const userId of userIds) {
      const userTweets = await this.findByUserId(userId);
      allTweets.push(...userTweets);
    }
    
    // Sort by createdAt descending and limit
    return allTweets
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }
}
