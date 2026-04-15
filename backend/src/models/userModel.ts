import { Schema, model } from 'mongoose';

const userSchema = new Schema({
    fullName: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        unique: true,
        required: true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
        match: /.+\@.+\..+/,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['Admin', 'Member'],
        default: 'Member',
    },
    avatar: {
        type: String,
        default: null,
    },
    notificationPreferences: {
        type: Object,
        default: {},
    },
}, { timestamps: true });

const User = model('User', userSchema);

export default User;