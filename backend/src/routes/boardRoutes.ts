import { Router } from 'express';
import {
  createBoard,
  getBoards,
  updateBoard,
  deleteBoard,
} from '../controllers/boardController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

// Route to create a new board
router.post('/', authenticate, createBoard);

// Route to get all boards
router.get('/', authenticate, getBoards);

// Route to update a specific board by ID
router.put('/:id', authenticate, updateBoard);

// Route to delete a specific board by ID
router.delete('/:id', authenticate, deleteBoard);

export default router;