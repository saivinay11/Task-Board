import { Router } from 'express';
import {
  createBoard,
  getAllBoards,
  updateBoard,
  deleteBoard,
} from '../controllers/boardController';
import authenticate from '../middleware/authMiddleware';

const router = Router();

router.post('/', authenticate, createBoard);
router.get('/', authenticate, getAllBoards);
router.put('/:id', authenticate, updateBoard);
router.delete('/:id', authenticate, deleteBoard);

export default router;
