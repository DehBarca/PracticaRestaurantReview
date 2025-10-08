import { Router } from "express";
import { authMiddleware } from '../middlewares/auth';
import * as reviewController from './controller';

const router = Router();

// Create review
router.post('/create', authMiddleware, reviewController.createReview)

export default router;