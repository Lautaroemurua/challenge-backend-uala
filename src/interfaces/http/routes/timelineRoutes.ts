import { Router } from 'express';
import { TimelineController } from '../controllers/TimelineController';

export function createTimelineRoutes(timelineController: TimelineController): Router {
  const router = Router();

  router.get('/timeline', (req, res) => timelineController.getTimeline(req, res));

  return router;
}
