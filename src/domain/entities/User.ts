export class User {
  public readonly id: string;
  public readonly username: string;
  public readonly createdAt: Date;

  constructor(id: string, username: string) {
    this.id = id;
    this.username = username;
    this.createdAt = new Date();
  }
}
