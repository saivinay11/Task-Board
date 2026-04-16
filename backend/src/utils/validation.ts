import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const validateRegistration = [
    body('fullName').notEmpty().withMessage('Full name is required.'),
    body('username').notEmpty().withMessage('Username is required.').isAlphanumeric().withMessage('Username must be alphanumeric.'),
    body('email').isEmail().withMessage('Valid email is required.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.'),
];

export const validateLogin = [
    body('username').notEmpty().withMessage('Username is required.'),
    body('password').notEmpty().withMessage('Password is required.'),
];

export const validateTaskCreation = [
    body('title').notEmpty().withMessage('Title is required.'),
    body('description').optional().isString().withMessage('Description must be a string.'),
    body('assignees').optional().isArray().withMessage('Assignees must be an array.'),
    body('priority').optional().isIn(['Critical', 'High', 'Medium', 'Low']).withMessage('Priority must be one of the following: Critical, High, Medium, Low.'),
    body('dueDate').optional().isISO8601().withMessage('Due date must be a valid date.'),
];

export const validateReportSubmission = [
    body('workedOnToday').notEmpty().withMessage('Worked on today is required.'),
    body('workingOnTomorrow').notEmpty().withMessage('Working on tomorrow is required.'),
    body('blockers').optional().isString().withMessage('Blockers must be a string.'),
];

export const validatePasswordReset = [
    body('email').isEmail().withMessage('Valid email is required.'),
    body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters long.'),
    body('confirmPassword').notEmpty().withMessage('Confirm password is required.'),
];

export const validateInput = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};
