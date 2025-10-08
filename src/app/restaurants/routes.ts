import { Router } from "express";
import { authMiddleware } from '../middlewares/auth';
import * as restaurantController from './controller';

const router = Router();

// Create restaurant
/**
 * @swagger
 * /reviews/getAll:
 *   get:
 *     summary: Obtener todas las reseñas
 *     responses:
 *       409:
 *         description: Nombre ocupado
 *       200:
 *         description: Lista de todas las reseñas
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 allReviews:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Review'    
 */
router.post('/create', authMiddleware, restaurantController.createRestaurant);

// Get restaurant reviews
/**
 * @swagger
 * /restaurants/getReviews:
 *   get:
 *     summary: Obtener reseñas de un restaurante
 *     parameters:
 *       - in: query
 *         name: restaurantId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de reseñas
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 reviews:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Review'
 */
router.get('/getReviews', authMiddleware, restaurantController.getRestaurantReviews);

// Get restaurant by name
/**
 * @swagger
 * /restaurants/getRestaruantByName:
 *   get:
 *     summary: Buscar restaurante por nombre
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Restaurante(s) encontrado(s)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 restaurant:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Restaurant'
 *       404:
 *         description: Restaurante no encontrado
 */
router.get('/getRestaruantByName', authMiddleware, restaurantController.getRestaurantByName);

// Get restaurants
/**
 * @swagger
 * /restaurants/getRestaurants:
 *   get:
 *     summary: Obtener todos los restaurantes
 *     responses:
 *       200:
 *         description: Lista de restaurantes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 restaurants:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Restaurant'
 */
router.get('/getRestaurants', authMiddleware, restaurantController.getRestaurants);

export default router;