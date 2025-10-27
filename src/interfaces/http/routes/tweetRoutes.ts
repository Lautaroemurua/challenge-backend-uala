import { Router } from 'express';
import { TweetController } from '../controllers/TweetController';

export function createTweetRoutes(tweetController: TweetController): Router {
  const router = Router();

  router.post('/tweets', (req, res) => tweetController.createTweet(req, res));

  return router;
}
