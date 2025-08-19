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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const User_1 = require("../models/User");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_1 = require("../middlewares/auth");
const checkRole_1 = require("../middlewares/checkRole");
const router = (0, express_1.Router)();
const JWT_SECRET = process.env.JWT_SECRET || 'fallbacksecret';
// فقط ادمین‌ها می‌توانند کتاب بسازند
router.post('/books', auth_1.authenticateToken, (0, checkRole_1.checkRole)(['admin']), (req, res) => {
    res.send('کتاب جدید ساخته شد!');
});
// همه کاربران لاگین کرده می‌توانند لیست کتاب‌ها را ببینند
router.get('/books', auth_1.authenticateToken, (req, res) => {
    res.send('لیست کتاب‌ها');
});
router.post('/register', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, password, role } = req.body; // اضافه کردن role
    try {
        const existing = yield User_1.User.findOne({ where: { username } });
        if (existing)
            return res.status(400).json({ error: 'کاربر تکراری است' });
        const hash = yield bcrypt_1.default.hash(password, 10);
        const user = yield User_1.User.create({
            username,
            password: hash,
            role: role || 'user' // پیش‌فرض user
        });
        res.status(201).json({ message: 'ثبت‌نام موفق', userId: user.id, role: user.role });
    }
    catch (_a) {
        res.status(500).json({ error: 'خطا در ثبت‌نام' });
    }
}));
router.post('/login', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, password } = req.body;
    try {
        const user = yield User_1.User.findOne({ where: { username } });
        if (!user)
            return res.status(401).json({ error: 'کاربر یافت نشد' });
        const match = yield bcrypt_1.default.compare(password, user.password);
        if (!match)
            return res.status(401).json({ error: 'رمز اشتباه' });
        const token = jsonwebtoken_1.default.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    }
    catch (_a) {
        res.status(500).json({ error: 'خطای ورود' });
    }
}));
exports.default = router;
