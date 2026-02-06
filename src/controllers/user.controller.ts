import { User } from '../models/User.js';

// Créer un utilisateur
const user = new User({
    username: 'johndoe',
    email: 'john@example.com',
    password: 'SecurePass123'
});
await user.save();  // Le mot de passe sera automatiquement hashé

// Comparer le mot de passe
const isMatch = await user.comparePassword('SecurePass123');

// Utiliser les méthodes statiques
const userByEmail = await User.findByEmail('john@example.com');
const userByUsername = await User.findByUsername('johndoe');
