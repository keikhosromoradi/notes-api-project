import { Router } from 'express';
import { authenticateToken } from '../middlewares/auth';
import { getAllNotes, createNote, updateNote, deleteNote } from '../controllers/noteController';

const router = Router();

router.get('/', authenticateToken, getAllNotes);
router.post('/', authenticateToken, createNote);
router.put('/:id', authenticateToken, updateNote);
router.delete('/:id', authenticateToken, deleteNote);

export default router;
