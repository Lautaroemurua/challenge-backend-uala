import { Router } from 'express';
import { FollowController } from '../controllers/FollowController';

export function createFollowRoutes(followController: FollowController): Router {
  const router = Router();

  router.post('/follow', (req, res) => followController.followUser(req, res));

  return router;
}
