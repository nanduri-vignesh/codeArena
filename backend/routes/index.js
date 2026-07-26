import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import systemRoutes from './systemRoutes.js';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';
import battleRoutes from './battleRoutes.js';
import leaderboardRoutes from './leaderboardRoutes.js';
import achievementRoutes from './achievementRoutes.js';
import dailyChallengeRoutes from './dailyChallengeRoutes.js';
import notificationRoutes from './notificationRoutes.js';
import multiplayerRoutes from './multiplayerRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

// Mount API v1 sub-routers
router.use('/health', healthRoutes);
router.use('/system', systemRoutes);
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/battles', battleRoutes);
router.use('/leaderboards', leaderboardRoutes);
router.use('/achievements', achievementRoutes);
router.use('/daily-challenges', dailyChallengeRoutes);
router.use('/notifications', notificationRoutes);
router.use('/multiplayer', multiplayerRoutes);
router.use('/admin', adminRoutes);

export default router;
