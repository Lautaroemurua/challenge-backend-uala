import { Request, Response } from 'express';
import { CreateTweetUseCase } from '../../../application/use-cases/CreateTweetUseCase';

export class TweetController {
  constructor(private createTweetUseCase: CreateTweetUseCase) {}

  async createTweet(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.headers['x-user-id'] as string;
      const { content } = req.body;

      if (!userId) {
        res.status(400).json({ error: 'User ID is required in headers (x-user-id)' });
        return;
      }

      if (!content) {
        res.status(400).json({ error: 'Content is required' });
        return;
      }

      const tweet = await this.createTweetUseCase.execute(userId, content);
      res.status(201).json(tweet);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }
}
