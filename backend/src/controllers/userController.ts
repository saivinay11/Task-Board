import { Request, Response } from 'express';
import User from '../models/userModel';

// Fetch user profile
export const getUserProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id; // Assuming user ID is stored in the JWT token
        const user = await User.findById(userId).select('-password'); // Exclude password from response
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Update user settings
export const updateUserSettings = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id; // Assuming user ID is stored in the JWT token
        const updates = req.body; // Get updates from request body
        const user = await User.findByIdAndUpdate(userId, updates, { new: true, runValidators: true }).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Additional user management functions can be added here as needed.