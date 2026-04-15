import { Request, Response } from 'express';
import Board from '../models/boardModel';

// Create a new board
export const createBoard = async (req: Request, res: Response) => {
    try {
        const { title, description } = req.body;
        const newBoard = await Board.create({ title, description });
        res.status(201).json(newBoard);
    } catch (error) {
        res.status(500).json({ message: 'Error creating board', error });
    }
};

// Get all boards
export const getAllBoards = async (req: Request, res: Response) => {
    try {
        const boards = await Board.find();
        res.status(200).json(boards);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching boards', error });
    }
};

// Update a board
export const updateBoard = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;
        const updatedBoard = await Board.findByIdAndUpdate(id, { title, description }, { new: true });
        if (!updatedBoard) {
            return res.status(404).json({ message: 'Board not found' });
        }
        res.status(200).json(updatedBoard);
    } catch (error) {
        res.status(500).json({ message: 'Error updating board', error });
    }
};

// Delete a board
export const deleteBoard = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const deletedBoard = await Board.findByIdAndDelete(id);
        if (!deletedBoard) {
            return res.status(404).json({ message: 'Board not found' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting board', error });
    }
};