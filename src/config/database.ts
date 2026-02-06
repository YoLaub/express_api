import mongoose from 'mongoose';
import { env } from './environment.js';

export const connectDatabase = async (): Promise<void> => {
    try {
        await mongoose.connect(env.MONGODB_URI, {
            maxPoolSize: 10,
            minPoolSize: 2,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });

        console.log('✅ MongoDB connecté avec succès');

        mongoose.connection.on('error', (err) => {
            console.error('❌ Erreur MongoDB:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.warn('⚠️ MongoDB déconnecté');
        });

    } catch (error) {
        console.error('❌ Échec de connexion MongoDB:', error);
        process.exit(1);
    }
};
