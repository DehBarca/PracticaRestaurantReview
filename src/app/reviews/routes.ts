import { Router } from "express";
import { authMiddleware } from '../middlewares/auth';
import * as reviewController from './controller';

const router = Router();

// Create review
/**
 * @swagger
 * /reviews/create:
 *   post:
 *     summary: Crear una reseña
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               restaurantId:
 *                 type: string
 *               reviewText:
 *                 type: string
 *               rate:
 *                 type: number
 *     responses:
 *       201:
 *         description: Reseña creada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 newReview:
 *                   $ref: '#/components/schemas/Review'
 *       409:
 *         description: Ya existe una reseña para este restaurante por este usuario
 */
router.post('/create', authMiddleware, reviewController.createReview)

//  Get My Reviews
/**
 * @swagger
 * /reviews/myReviews:
 *   get:
 *     summary: Obtener mis reseñas
 *     responses:
 *       200:
 *         description: Lista de reseñas propias
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 myReviews:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Review'
 *       200:
 *         description: No tienes reseñas
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
router.get('/myReviews', authMiddleware, reviewController.getMyReviews);

// Get all reviews
/**
 * @swagger
 * /reviews/getAll:
 *   get:
 *     summary: Obtener todas las reseñas
 *     responses:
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
router.get('/getAll', authMiddleware, reviewController.getAllReviews);
export default router;