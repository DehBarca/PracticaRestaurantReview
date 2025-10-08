import { Router } from "express";
import { getUsers } from "./controller";
import { authMiddleware } from '../middlewares/auth';
import * as userController from './controller';

const router = Router();

/**
 * @swagger
 * /users:
 *   get:
 *     description: Listar usuarios
 *     parameters:
 *       - in: query
 *         name: token
 *         description: auth user token
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: success
 *       400:
 *         description: missing token
 */
router.get('', authMiddleware, getUsers)

//  Login
router.post('/login', userController.login);

//  Create
router.post('/create', userController.createUser);

//  Delete
router.delete('/delete', userController.deleteUser);

//  GetReviews
router.get('/getReviews', authMiddleware, userController.getReviews);

export default router;