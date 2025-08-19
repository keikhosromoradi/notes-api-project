import { Request, Response } from 'express';
import { Book } from '../models/Book';
import { Note } from '../models/Note';

export const createBook = async (req: Request, res: Response) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'عنوان الزامی است' });

  try {
    const book = await Book.create({ title });
    res.status(201).json(book);
  } catch {
    res.status(500).json({ error: 'خطا در ایجاد کتاب' });
  }
};

export const getAllBooks = async (_req: Request, res: Response) => {
  try {
    const books = await Book.findAll();
    res.json(books);
  } catch {
    res.status(500).json({ error: 'خطا در دریافت کتاب‌ها' });
  }
};

export const getBookWithNotes = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const book = await Book.findByPk(id, {
      include: [Note]
    });
    if (!book) return res.status(404).json({ error: 'کتاب پیدا نشد' });
    res.json(book);
  } catch {
    res.status(500).json({ error: 'خطا در دریافت کتاب' });
  }
};

export const updateBook = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title } = req.body;

  try {
    const book = await Book.findByPk(id);
    if (!book) return res.status(404).json({ error: 'کتاب پیدا نشد' });

    book.set('title', title);
    await book.save();

    res.json(book);
  } catch {
    res.status(500).json({ error: 'خطا در ویرایش کتاب' });
  }
};

export const deleteBook = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const book = await Book.findByPk(id);
    if (!book) return res.status(404).json({ error: 'کتاب پیدا نشد' });

    await book.destroy();
    res.json({ message: 'کتاب حذف شد' });
  } catch {
    res.status(500).json({ error: 'خطا در حذف کتاب' });
  }
};
