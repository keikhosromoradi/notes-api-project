import { Request, Response } from 'express';
import { Note } from '../models/Note';

export const getAllNotes = async (_req: Request, res: Response) => {
  try {
    const notes = await Note.findAll();
    res.json(notes);
  } catch {
    res.status(500).json({ error: 'خطا در دریافت یادداشت‌ها' });
  }
};


export const createNote = async (req: Request, res: Response) => {
  const { text, bookId } = req.body;

  if (!text || !bookId) {
    return res.status(400).json({ error: 'متن یادداشت و شناسه کتاب الزامی است' });
  }

  try {
    const newNote = await Note.create({ text, bookId });
    res.status(201).json(newNote);
  
} catch (error) {
  console.error('خطا در ساخت یادداشت:', error); // لاگ‌گیری دقیق
  res.status(500).json({ error: 'خطا در ساخت یادداشت', details: error });
}

};


export const updateNote = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { text } = req.body;

  try {
    const note = await Note.findByPk(id);
    if (!note) return res.status(404).json({ error: 'یادداشت پیدا نشد' });

    note.set('text', text);
    await note.save();

    res.json(note);
  } catch {
    res.status(500).json({ error: 'خطا در ویرایش یادداشت' });
  }
};

export const deleteNote = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const note = await Note.findByPk(id);
    if (!note) return res.status(404).json({ error: 'یادداشت پیدا نشد' });

    await note.destroy();
    res.json({ message: 'یادداشت حذف شد' });
  } catch {
    res.status(500).json({ error: 'خطا در حذف یادداشت' });
  }
};
