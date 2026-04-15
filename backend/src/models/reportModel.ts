import { Schema, model } from 'mongoose';

const reportSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    date: {
        type: Date,
        required: true,
        default: Date.now
    },
    workedOnToday: {
        type: String,
        required: true
    },
    workingOnTomorrow: {
        type: String,
        required: true
    },
    blockers: {
        type: String,
        default: ''
    },
    mood: {
        type: String,
        enum: ['Happy', 'Neutral', 'Sad'],
        default: 'Neutral'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Report = model('Report', reportSchema);

export default Report;