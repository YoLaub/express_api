import type { Request, Response, NextFunction } from 'express';
import { z, ZodError, type ZodType } from 'zod';

// ✅ Interface pour les erreurs
interface ValidationErrorDetail {
    field: string;
    message: string;
}

// ✅ Formater les erreurs (type explicite)
const formatErrors = (error: ZodError): ValidationErrorDetail[] => {
    return error.issues.map(issue => ({
        field: issue.path.join('.'),
        message: issue.message
    }));
};

// ✅ Validation générique
export const validate = <T extends ZodType>(schema: T) =>
    async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            await schema.parseAsync({
                body: req.body,
                query: req.query,
                params: req.params
            });
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                res.status(400).json({
                    status: 'error',
                    message: 'Erreur de validation',
                    errors: formatErrors(error)
                });
                return;
            }
            next(error);
        }
    };

// ✅ Validation du body uniquement
export const validateBody = <T extends ZodType>(schema: T) =>
    async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            req.body = await schema.parseAsync(req.body);
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                res.status(400).json({
                    status: 'error',
                    message: 'Données invalides',
                    errors: formatErrors(error)
                });
                return;
            }
            next(error);
        }
    };
