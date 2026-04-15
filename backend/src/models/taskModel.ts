import { Schema, model } from 'mongoose';

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    assignees: [{
        type: Schema.Types.ObjectId,
        ref: 'User',
    }],
    priority: {
        type: String,
        enum: ['Critical', 'High', 'Medium', 'Low'],
        default: 'Medium',
    },
    dueDate: {
        type: Date,
        required: true,
    },
    labels: [{
        type: Schema.Types.ObjectId,
        ref: 'Label',
    }],
    checklist: [{
        item: {
            type: String,
            required: true,
        },
        completed: {
            type: Boolean,
            default: false,
        },
    }],
    attachments: [{
        type: String,
    }],
    activityLog: [{
        action: {
            type: String,
            required: true,
        },
        timestamp: {
            type: Date,
            default: Date.now,
        },
    }],
}, {
    timestamps: true,
});

const Task = model('Task', taskSchema);

export default Task;