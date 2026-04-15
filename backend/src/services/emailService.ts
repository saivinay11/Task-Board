import nodemailer from 'nodemailer';
import { User } from '../models/userModel'; // Adjust the import based on your user model location
import { EmailLog } from '../models/emailLogModel'; // Assuming you have an EmailLog model for logging sent emails

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendEmail = async (to: string, subject: string, text: string, html?: string) => {
    const mailOptions = {
        from: process.env.EMAIL_FROM,
        to,
        subject,
        text,
        html,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        await logEmail(to, subject, text, html, info.messageId);
        return info;
    } catch (error) {
        console.error('Error sending email:', error);
        throw new Error('Email could not be sent');
    }
};

const logEmail = async (to: string, subject: string, text: string, html?: string, messageId?: string) => {
    const emailLog = new EmailLog({
        to,
        subject,
        text,
        html,
        messageId,
        sentAt: new Date(),
    });
    await emailLog.save();
};

export const sendTaskAssignedEmail = async (user: User, taskTitle: string) => {
    const subject = `Task Assigned: ${taskTitle}`;
    const text = `You have been assigned a new task: ${taskTitle}.`;
    const html = `<p>You have been assigned a new task: <strong>${taskTitle}</strong>.</p>`;
    await sendEmail(user.email, subject, text, html);
};

// Additional email functions can be added here, such as reminders, alerts, etc.