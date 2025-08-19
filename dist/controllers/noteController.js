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
exports.deleteNote = exports.updateNote = exports.createNote = exports.getAllNotes = void 0;
const Note_1 = require("../models/Note");
const getAllNotes = (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const notes = yield Note_1.Note.findAll();
        res.json(notes);
    }
    catch (_a) {
        res.status(500).json({ error: 'خطا در دریافت یادداشت‌ها' });
    }
});
exports.getAllNotes = getAllNotes;
const createNote = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { text, bookId } = req.body;
    if (!text || !bookId) {
        return res.status(400).json({ error: 'متن یادداشت و شناسه کتاب الزامی است' });
    }
    try {
        const newNote = yield Note_1.Note.create({ text, bookId });
        res.status(201).json(newNote);
    }
    catch (error) {
        console.error('خطا در ساخت یادداشت:', error); // لاگ‌گیری دقیق
        res.status(500).json({ error: 'خطا در ساخت یادداشت', details: error });
    }
});
exports.createNote = createNote;
const updateNote = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { text } = req.body;
    try {
        const note = yield Note_1.Note.findByPk(id);
        if (!note)
            return res.status(404).json({ error: 'یادداشت پیدا نشد' });
        note.set('text', text);
        yield note.save();
        res.json(note);
    }
    catch (_a) {
        res.status(500).json({ error: 'خطا در ویرایش یادداشت' });
    }
});
exports.updateNote = updateNote;
const deleteNote = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        const note = yield Note_1.Note.findByPk(id);
        if (!note)
            return res.status(404).json({ error: 'یادداشت پیدا نشد' });
        yield note.destroy();
        res.json({ message: 'یادداشت حذف شد' });
    }
    catch (_a) {
        res.status(500).json({ error: 'خطا در حذف یادداشت' });
    }
});
exports.deleteNote = deleteNote;
