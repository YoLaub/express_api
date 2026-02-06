import { z } from 'zod';

export const signupSchema = z.object({
    body: z.object({
        username: z.string()
            .min(3, 'Le nom doit contenir au moins 3 caractères')
            .max(30, 'Le nom ne doit pas dépasser 30 caractères'),
        email: z.string()
            .email('Email invalide'),
        password: z.string()
            .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
            .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                'Le mot de passe doit contenir une majuscule, une minuscule et un chiffre'),
        roles: z.array(z.enum(['user', 'moderator', 'admin'])).optional()
    })
});

export const signinSchema = z.object({
    body: z.object({
        username: z.string(),
        password: z.string()
    })
});

export type SignupInput = z.infer<typeof signupSchema>['body'];
export type SigninInput = z.infer<typeof signinSchema>['body'];
