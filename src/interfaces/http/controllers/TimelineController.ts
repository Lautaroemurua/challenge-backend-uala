import { Request, Response } from 'express';
import { GetTimelineUseCase } from '../../../application/use-cases/GetTimelineUseCase';

export class TimelineController {
  constructor(private getTimelineUseCase: GetTimelineUseCase) {}

  async getTimeline(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.headers['x-user-id'] as string;
      const limit = parseInt(req.query.limit as string) || 50;

      if (!userId) {
        res.status(400).json({ error: 'User ID is required in headers (x-user-id)' });
        return;
      }

      const tweets = await this.getTimelineUseCase.execute(userId, limit);
      res.status(200).json(tweets);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }
}
