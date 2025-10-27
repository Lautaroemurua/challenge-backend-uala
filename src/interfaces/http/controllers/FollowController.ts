import { Request, Response } from 'express';
import { FollowUserUseCase } from '../../../application/use-cases/FollowUserUseCase';

export class FollowController {
  constructor(private followUserUseCase: FollowUserUseCase) {}

  async followUser(req: Request, res: Response): Promise<void> {
    try {
      const followerId = req.headers['x-user-id'] as string;
      const { followingId } = req.body;

      if (!followerId) {
        res.status(400).json({ error: 'User ID is required in headers (x-user-id)' });
        return;
      }

      if (!followingId) {
        res.status(400).json({ error: 'followingId is required' });
        return;
      }

      const follow = await this.followUserUseCase.execute(followerId, followingId);
      res.status(201).json(follow);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }
}
