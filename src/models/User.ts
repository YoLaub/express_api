import mongoose, { Schema, Document, Types, Model } from 'mongoose';
import bcrypt from 'bcryptjs';

// Interface du document User
export interface IUser extends Document {
    _id: Types.ObjectId;
    username: string;
    email: string;
    password: string;
    roles: Types.ObjectId[];
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}

// Interface pour les méthodes statiques du modèle
interface IUserModel extends Model<IUser> {
    findByEmail(email: string): Promise<IUser | null>;
    findByUsername(username: string): Promise<IUser | null>;
}

// Schéma Mongoose
const userSchema = new Schema<IUser, IUserModel>(
    {
        username: {
            type: String,
            required: [true, 'Le nom d\'utilisateur est requis'],
            unique: true,
            trim: true,
            minlength: [3, 'Le nom doit contenir au moins 3 caractères'],
            maxlength: [30, 'Le nom ne doit pas dépasser 30 caractères']
        },
        email: {
            type: String,
            required: [true, 'L\'email est requis'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Email invalide']
        },
        password: {
            type: String,
            required: [true, 'Le mot de passe est requis'],
            minlength: [8, 'Le mot de passe doit contenir au moins 8 caractères'],
            select: false  // Ne pas inclure par défaut dans les requêtes
        },
        roles: [
            {
                type: Schema.Types.ObjectId,
                ref: 'Role'
            }
        ],
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        toJSON: {
            transform: (doc, ret ) => {
                const { password, ...userWithoutPassword } = ret;
                return ret;
            }
        }
    }
);

// Hook pre-save : Hasher le mot de passe avant sauvegarde
userSchema.pre('save', async function() {
    if (!this.isModified('password')) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 12);
});

// Méthode d'instance : Comparer le mot de passe
userSchema.methods.comparePassword = async function(
    candidatePassword: string
): Promise<boolean> {
    try {
        return await bcrypt.compare(candidatePassword, this.password);
    } catch (error) {
        return false;
    }
};

// Méthode statique : Trouver par email
userSchema.statics.findByEmail = async function(
    email: string
): Promise<IUser | null> {
    return this.findOne({ email: email.toLowerCase() });
};

// Méthode statique : Trouver par username
userSchema.statics.findByUsername = async function(
    username: string
): Promise<IUser | null> {
    return this.findOne({ username });
};

// Créer et exporter le modèle
export const User = mongoose.model<IUser, IUserModel>('User', userSchema);
