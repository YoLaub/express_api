import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().default(8080),
    MONGODB_URI: z.string(),
    JWT_SECRET: z.string().min(32),
    // ✅ Transformer en string explicite
    JWT_EXPIRES_IN: z.string().default('24h').transform((val) => val as string),
    CORS_ORIGIN: z.string()
});

export const env = envSchema.parse(process.env);
