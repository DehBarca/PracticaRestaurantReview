import {Router} from 'express';
import userRoutes from './users/routes';
import restaurantRoutes from './restaurants/routes';
import reviewRoutes from './reviews/routes'

const router = Router();

router.use('/users', userRoutes);
router.use('/restaurants', restaurantRoutes);
router.use('/reviews', reviewRoutes);

export default router;