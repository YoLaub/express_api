import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/environment.js';
import { Role } from './models/Role.js';

const initializeRoles = async (): Promise<void> => {
    const roles = ['user', 'moderator', 'admin'];

    for (const roleName of roles) {
        const exists = await Role.findOne({ name: roleName });
        if (!exists) {
            await Role.create({ name: roleName });
            console.log(`✅ Rôle '${roleName}' créé`);
        }
    }
};

const startServer = async (): Promise<void> => {
    try {
        // Connexion à MongoDB
        await connectDatabase();

        // Initialiser les rôles
        await initializeRoles();

        // Créer l'application
        const app = createApp();

        // Démarrer le serveur
        app.listen(env.PORT, () => {
            console.log(`🚀 Serveur démarré sur http://localhost:${env.PORT}`);
            console.log(`📝 Environnement: ${env.NODE_ENV}`);
        });

    } catch (error) {
        console.error('❌ Erreur au démarrage:', error);
        process.exit(1);
    }
};

// Gestion des arrêts gracieux
process.on('SIGTERM', () => {
    console.log('👋 SIGTERM reçu, arrêt gracieux...');
    process.exit(0);
});

startServer();
