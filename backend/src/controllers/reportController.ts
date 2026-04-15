import { Request, Response } from 'express';
import { Report } from '../models/reportModel';

// Submit a daily report
export const submitReport = async (req: Request, res: Response) => {
    const { userId, workedOnToday, workingOnTomorrow, blockers, mood } = req.body;

    try {
        const newReport = await Report.create({
            userId,
            workedOnToday,
            workingOnTomorrow,
            blockers,
            mood,
        });

        return res.status(201).json(newReport);
    } catch (error) {
        return res.status(500).json({ message: 'Error submitting report', error });
    }
};

// Retrieve reports for a user
export const getReports = async (req: Request, res: Response) => {
    const { userId } = req.params;

    try {
        const reports = await Report.findAll({ where: { userId } });
        return res.status(200).json(reports);
    } catch (error) {
        return res.status(500).json({ message: 'Error retrieving reports', error });
    }
};

// Admin: Retrieve all reports
export const getAllReports = async (req: Request, res: Response) => {
    try {
        const reports = await Report.findAll();
        return res.status(200).json(reports);
    } catch (error) {
        return res.status(500).json({ message: 'Error retrieving reports', error });
    }
};