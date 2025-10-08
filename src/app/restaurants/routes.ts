import { Router } from "express";
import { authMiddleware } from '../middlewares/auth';
import * as restaurantController from './controller';

const router = Router();

// Create restaurant
router.post('/create', authMiddleware, restaurantController.createRestaurant);

// Get restaurant reviews
router.get('/getReviews', authMiddleware, restaurantController.getRestaurantReviews);

// Get restaurant by name
router.get('/getRestaruantByName', authMiddleware, restaurantController.getRestaurantByName);

// Get restaurants
router.get('/getRestaurants', restaurantController.getRestaurants);

export default router;