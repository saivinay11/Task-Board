import { PrismaClient } from '@prisma/client';
import { Task, User } from '../models/taskModel';

const prisma = new PrismaClient();

export const createTask = async (taskData: Task) => {
    const task = await prisma.task.create({
        data: taskData,
    });
    return task;
};

export const getTasksByUserId = async (userId: string) => {
    const tasks = await prisma.task.findMany({
        where: { assignees: { some: { id: userId } } },
        include: { assignees: true, labels: true, comments: true },
    });
    return tasks;
};

export const updateTask = async (taskId: string, taskData: Partial<Task>) => {
    const updatedTask = await prisma.task.update({
        where: { id: taskId },
        data: taskData,
    });
    return updatedTask;
};

export const deleteTask = async (taskId: string) => {
    const deletedTask = await prisma.task.delete({
        where: { id: taskId },
    });
    return deletedTask;
};

export const getTaskById = async (taskId: string) => {
    const task = await prisma.task.findUnique({
        where: { id: taskId },
        include: { assignees: true, labels: true, comments: true },
    });
    return task;
};