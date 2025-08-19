"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBook = exports.updateBook = exports.getBookWithNotes = exports.getAllBooks = exports.createBook = void 0;
const Book_1 = require("../models/Book");
const Note_1 = require("../models/Note");
const createBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { title } = req.body;
    if (!title)
        return res.status(400).json({ error: 'عنوان الزامی است' });
    try {
        const book = yield Book_1.Book.create({ title });
        res.status(201).json(book);
    }
    catch (_a) {
        res.status(500).json({ error: 'خطا در ایجاد کتاب' });
    }
});
exports.createBook = createBook;
const getAllBooks = (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const books = yield Book_1.Book.findAll();
        res.json(books);
    }
    catch (_a) {
        res.status(500).json({ error: 'خطا در دریافت کتاب‌ها' });
    }
});
exports.getAllBooks = getAllBooks;
const getBookWithNotes = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        const book = yield Book_1.Book.findByPk(id, {
            include: [Note_1.Note]
        });
        if (!book)
            return res.status(404).json({ error: 'کتاب پیدا نشد' });
        res.json(book);
    }
    catch (_a) {
        res.status(500).json({ error: 'خطا در دریافت کتاب' });
    }
});
exports.getBookWithNotes = getBookWithNotes;
const updateBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { title } = req.body;
    try {
        const book = yield Book_1.Book.findByPk(id);
        if (!book)
            return res.status(404).json({ error: 'کتاب پیدا نشد' });
        book.set('title', title);
        yield book.save();
        res.json(book);
    }
    catch (_a) {
        res.status(500).json({ error: 'خطا در ویرایش کتاب' });
    }
});
exports.updateBook = updateBook;
const deleteBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        const book = yield Book_1.Book.findByPk(id);
        if (!book)
            return res.status(404).json({ error: 'کتاب پیدا نشد' });
        yield book.destroy();
        res.json({ message: 'کتاب حذف شد' });
    }
    catch (_a) {
        res.status(500).json({ error: 'خطا در حذف کتاب' });
    }
});
exports.deleteBook = deleteBook;
