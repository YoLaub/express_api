import express, {type Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/environment.js';
import { errorHandler } from './middlewares/error.middleware.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';

export const createApp = (): Application => {
    const app = express();

    // Middlewares de sécurité
    app.use(helmet());
    app.use(cors({
        origin: env.CORS_ORIGIN,
        credentials: true
    }));

    // Parsers
    app.use(express.json({ limit: '10mb' }));
    app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Rate limiting (recommandé en production)
    // import rateLimit from 'express-rate-limit';
    // const limiter = rateLimit({
    //   windowMs: 15 * 60 * 1000,
    //   max: 100
    // });
    // app.use('/api/', limiter);

    // Routes
    app.get('/health', (req, res) => {
        res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    app.use('/api/auth', authRoutes);
    app.use('/api/test', userRoutes);

    // Gestion d'erreurs
    app.use(errorHandler);

    return app;
};
