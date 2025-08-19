import { Router } from 'express';
import {
  createBook,
  getAllBooks,
  getBookWithNotes,
  updateBook,
  deleteBook,
} from '../controllers/bookController';
import { authenticateToken } from '../middlewares/auth';

const router = Router();

router.post('/', authenticateToken, createBook);
router.get('/', authenticateToken, getAllBooks);
router.get('/:id', authenticateToken, getBookWithNotes);
router.put('/:id', authenticateToken, updateBook);
router.delete('/:id', authenticateToken, deleteBook);

export default router;
