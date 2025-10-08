import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import IUser from '../interfaces/user';

declare global {
    namespace Express {
        interface Request {
            user?: IUser;
        }
    }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;
    if(!authHeader) return res.status(401).json({error: 'No token'});

    const token = authHeader.split(' ')[1];
    if(!token) return res.status(401).json({error: 'No token'});

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as IUser;
        req.user = decoded;
        return next();
    } catch (e) {
        return res.status(500).json({error: e});
    }
}