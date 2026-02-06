import jwt from 'jsonwebtoken';
import { env } from '../config/environment.js';

export const signToken = (payload: Record<string, any>): string => {
    return jwt.sign(
        payload,
        env.JWT_SECRET,
        {
            expiresIn: env.JWT_EXPIRES_IN,
            algorithm: 'HS256'
        } as jwt.SignOptions  // ✅ Cast final
    );
};
