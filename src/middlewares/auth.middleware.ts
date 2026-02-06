import type {Request, Response, NextFunction} from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/environment.js';
import { User } from '../models/User.js';

// Extension du type Request
declare global {
    namespace Express {
        interface Request {
            userId?: string;
            userRoles?: string[];
        }
    }
}

export const verifyToken = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const token = req.headers['x-access-token'] as string ||
            req.headers.authorization?.replace('Bearer ', '');

        if (!token) {
            res.status(403).json({
                message: 'Token non fourni'
            });
            return;
        }

        const decoded = jwt.verify(token, env.JWT_SECRET) as { id: string };
        req.userId = decoded.id;

        next();
    } catch (error) {
        res.status(401).json({
            message: 'Token invalide ou expiré'
        });
    }
};

export const requireRole = (...allowedRoles: string[]) =>
    async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const user = await User.findById(req.userId).populate('roles');

            if (!user) {
                res.status(404).json({ message: 'Utilisateur non trouvé' });
                return;
            }

            const userRoles = user.roles.map((role: any) => role.name);
            const hasPermission = allowedRoles.some(role => userRoles.includes(role));

            if (!hasPermission) {
                res.status(403).json({
                    message: `Accès refusé. Rôles requis: ${allowedRoles.join(', ')}`
                });
                return;
            }

            req.userRoles = userRoles;
            next();
        } catch (error) {
            next(error);
        }
    };
