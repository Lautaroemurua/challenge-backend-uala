export class Tweet {
  public static readonly MAX_LENGTH = 280;

  public readonly id: string;
  public readonly userId: string;
  public readonly content: string;
  public readonly createdAt: Date;

  constructor(id: string, userId: string, content: string) {
    if (content.length > Tweet.MAX_LENGTH) {
      throw new Error(`Tweet exceeds maximum length of ${Tweet.MAX_LENGTH} characters`);
    }
    
    if (content.trim().length === 0) {
      throw new Error('Tweet content cannot be empty');
    }
    
    this.id = id;
    this.userId = userId;
    this.content = content;
    this.createdAt = new Date();
  }
}
