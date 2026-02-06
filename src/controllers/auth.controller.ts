import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { Role } from '../models/Role.js';
import { env } from '../config/environment.js';
import { AppError } from '../middlewares/error.middleware.js';

export class AuthController {
    // ✅ Méthode signup
    static async signup(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { username, email, password, roles } = req.body;

            // Vérifier si l'utilisateur existe déjà
            const existingUser = await User.findOne({
                $or: [{ email }, { username }]
            });

            if (existingUser) {
                throw new AppError(400, 'Utilisateur ou email déjà existant');
            }

            // Créer l'utilisateur
            const user = new User({ username, email, password });

            // Assigner les rôles
            if (roles && roles.length > 0) {
                const foundRoles = await Role.find({ name: { $in: roles } });
                user.roles = foundRoles.map(role => role._id);
            } else {
                const userRole = await Role.findOne({ name: 'user' });
                user.roles = userRole ? [userRole._id] : [];
            }

            await user.save();

            res.status(201).json({
                status: 'success',
                message: 'Utilisateur créé avec succès',
                data: {
                    id: user._id,
                    username: user.username,
                    email: user.email
                }
            });
        } catch (error) {
            next(error);
        }
    }

    // ✅ Méthode signin
    static async signin(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { username, password } = req.body;

            // Rechercher l'utilisateur avec le mot de passe
            const user = await User.findOne({ username })
                .select('+password')
                .populate('roles');

            if (!user || !(await user.comparePassword(password))) {
                throw new AppError(401, 'Identifiants incorrects');
            }

            if (!user.isActive) {
                throw new AppError(403, 'Compte désactivé');
            }

            // Générer le token JWT
            const token = jwt.sign(
                { id: user._id },
                env.JWT_SECRET,
                { expiresIn: env.JWT_EXPIRES_IN } as jwt.SignOptions
            );

            const roles = user.roles.map((role: any) => role.name);

            res.status(200).json({
                status: 'success',
                data: {
                    user: {
                        id: user._id,
                        username: user.username,
                        email: user.email,
                        roles
                    },
                    accessToken: token
                }
            });
        } catch (error) {
            next(error);
        }
    }

    // ✅ Méthode me
    static async me(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const user = await User.findById(req.userId)
                .populate('roles')
                .select('-password');

            if (!user) {
                throw new AppError(404, 'Utilisateur non trouvé');
            }

            const roles = user.roles.map((role: any) => role.name);

            res.status(200).json({
                status: 'success',
                data: {
                    user: {
                        id: user._id,
                        username: user.username,
                        email: user.email,
                        roles,
                        isActive: user.isActive,
                        createdAt: user.createdAt,
                        updatedAt: user.updatedAt
                    }
                }
            });
        } catch (error) {
            next(error);
        }
    }
}
