import type {Request, Response, NextFunction} from 'express';

export class AppError extends Error {
    constructor(
        public statusCode: number,
        public message: string,
        public isOperational = true
    ) {
        super(message);
        Object.setPrototypeOf(this, AppError.prototype);
    }
}

export const errorHandler = (
    err: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    console.error('❌ Erreur:', err);

    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            status: 'error',
            message: err.message
        });
        return;
    }

    // Erreurs MongoDB
    if (err.name === 'MongoError' || err.name === 'ValidationError') {
        res.status(400).json({
            status: 'error',
            message: 'Erreur de validation des données'
        });
        return;
    }

    // Erreur par défaut
    res.status(500).json({
        status: 'error',
        message: 'Erreur serveur interne'
    });
};
