import type { ParamsDictionary, Query } from 'express-serve-static-core';

declare global {
    namespace Express {
        interface Request {
            userId?: string;
            userRoles?: string[];
            // Permettre l'override de params et query
            validatedParams?: Record<string, any>;
            validatedQuery?: Record<string, any>;
        }
    }
}
