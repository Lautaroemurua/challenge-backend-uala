import express, { Application } from 'express';
import { InMemoryUserRepository } from './infrastructure/repositories/InMemoryUserRepository';
import { InMemoryTweetRepository } from './infrastructure/repositories/InMemoryTweetRepository';
import { InMemoryFollowRepository } from './infrastructure/repositories/InMemoryFollowRepository';
import { CreateUserUseCase } from './application/use-cases/CreateUserUseCase';
import { CreateTweetUseCase } from './application/use-cases/CreateTweetUseCase';
import { FollowUserUseCase } from './application/use-cases/FollowUserUseCase';
import { GetTimelineUseCase } from './application/use-cases/GetTimelineUseCase';
import { UserController } from './interfaces/http/controllers/UserController';
import { TweetController } from './interfaces/http/controllers/TweetController';
import { FollowController } from './interfaces/http/controllers/FollowController';
import { TimelineController } from './interfaces/http/controllers/TimelineController';
import { createUserRoutes } from './interfaces/http/routes/userRoutes';
import { createTweetRoutes } from './interfaces/http/routes/tweetRoutes';
import { createFollowRoutes } from './interfaces/http/routes/followRoutes';
import { createTimelineRoutes } from './interfaces/http/routes/timelineRoutes';

const PORT = process.env.PORT || 3000;

// Initialize repositories
const userRepository = new InMemoryUserRepository();
const tweetRepository = new InMemoryTweetRepository();
const followRepository = new InMemoryFollowRepository();

// Initialize use cases
const createUserUseCase = new CreateUserUseCase(userRepository);
const createTweetUseCase = new CreateTweetUseCase(tweetRepository, userRepository);
const followUserUseCase = new FollowUserUseCase(followRepository, userRepository);
const getTimelineUseCase = new GetTimelineUseCase(tweetRepository, followRepository, userRepository);

// Initialize controllers
const userController = new UserController(createUserUseCase);
const tweetController = new TweetController(createTweetUseCase);
const followController = new FollowController(followUserUseCase);
const timelineController = new TimelineController(getTimelineUseCase);

// Initialize Express app
const app: Application = express();

// Middlewares
app.use(express.json());

// Routes
app.use('/api', createUserRoutes(userController));
app.use('/api', createTweetRoutes(tweetController));
app.use('/api', createFollowRoutes(followController));
app.use('/api', createTimelineRoutes(timelineController));

// Health check
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
});

export default app;
