import mongoose, { Schema, Document } from 'mongoose';

export interface IRole extends Document {
    name: 'user' | 'moderator' | 'admin';
    description?: string;
}

const roleSchema = new Schema<IRole>({
    name: {
        type: String,
        required: true,
        unique: true,
        enum: ['user', 'moderator', 'admin']
    },
    description: String
}, {
    timestamps: true
});

export const Role = mongoose.model<IRole>('Role', roleSchema);
