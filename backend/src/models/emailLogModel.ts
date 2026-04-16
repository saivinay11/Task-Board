import { Schema, model, Document } from 'mongoose';

export interface IEmailLog extends Document {
    to: string;
    subject: string;
    text: string;
    html?: string;
    messageId?: string;
    sentAt: Date;
}

const emailLogSchema = new Schema<IEmailLog>({
    to: { type: String, required: true },
    subject: { type: String, required: true },
    text: { type: String, required: true },
    html: { type: String },
    messageId: { type: String },
    sentAt: { type: Date, default: Date.now },
}, { timestamps: true });

const EmailLog = model<IEmailLog>('EmailLog', emailLogSchema);
export default EmailLog;
