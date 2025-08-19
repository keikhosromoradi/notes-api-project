import { Router } from 'express';
import { User } from '../models/User';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { authenticateToken } from '../middlewares/auth';
import { checkRole } from '../middlewares/checkRole';


const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'fallbacksecret';


// فقط ادمین‌ها می‌توانند کتاب بسازند
router.post('/books', authenticateToken, checkRole(['admin']), (req, res) => {
  res.send('کتاب جدید ساخته شد!');
});

// همه کاربران لاگین کرده می‌توانند لیست کتاب‌ها را ببینند
router.get('/books', authenticateToken, (req, res) => {
  res.send('لیست کتاب‌ها');
});



router.post('/register', async (req, res) => {
  const { username, password, role } = req.body; // اضافه کردن role
  try {
    const existing = await User.findOne({ where: { username } });
    if (existing) return res.status(400).json({ error: 'کاربر تکراری است' });

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      password: hash,
      role: role || 'user' // پیش‌فرض user
    });

    res.status(201).json({ message: 'ثبت‌نام موفق', userId: user.id, role: user.role });
  } catch {
    res.status(500).json({ error: 'خطا در ثبت‌نام' });
  }
});



router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ where: { username } });
    if (!user) return res.status(401).json({ error: 'کاربر یافت نشد' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'رمز اشتباه' });

    const token = jwt.sign(
  { id: user.id, username: user.username, role: user.role }, 
  JWT_SECRET, 
  { expiresIn: '1h' }
);


    res.json({ token });
  } catch {
    res.status(500).json({ error: 'خطای ورود' });
  }
});

export default router;

