import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
    fullName: string;
    username: string;
    email: string;
    password: string;
    role: 'Admin' | 'Member';
    avatar?: string | null;
    notificationPreferences: Record<string, any>;
}

const userSchema = new Schema<IUser>({
    fullName: { type: String, required: true },
    username: { type: String, unique: true, required: true },
    email: { type: String, unique: true, required: true, match: /.+\@.+\..+/ },
    password: { type: String, required: true },
    role: { type: String, enum: ['Admin', 'Member'], default: 'Member' },
    avatar: { type: String, default: null },
    notificationPreferences: { type: Object, default: {} },
}, { timestamps: true });

const User = model<IUser>('User', userSchema);
export default User;
