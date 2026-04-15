import { Notification } from '../models/notificationModel';
import { User } from '../models/userModel';
import { sendEmail } from './emailService';

export const createNotification = async (userId: string, message: string) => {
    const notification = await Notification.create({
        data: {
            userId,
            message,
            read: false,
        },
    });
    return notification;
};

export const getUserNotifications = async (userId: string) => {
    const notifications = await Notification.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
    });
    return notifications;
};

export const markNotificationAsRead = async (notificationId: string) => {
    const notification = await Notification.update({
        where: { id: notificationId },
        data: { read: true },
    });
    return notification;
};

export const sendTaskAssignedNotification = async (userId: string, taskTitle: string) => {
    const user = await User.findUnique({ where: { id: userId } });
    if (user) {
        const message = `You have been assigned a new task: ${taskTitle}`;
        await createNotification(userId, message);
        await sendEmail(user.email, 'New Task Assigned', message);
    }
};