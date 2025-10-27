export class Follow {
  public readonly followerId: string;
  public readonly followingId: string;
  public readonly createdAt: Date;

  constructor(followerId: string, followingId: string) {
    if (followerId === followingId) {
      throw new Error('Users cannot follow themselves');
    }
    
    this.followerId = followerId;
    this.followingId = followingId;
    this.createdAt = new Date();
  }
}
