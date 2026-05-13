import express from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../prisma';

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware для проверки авторизации
const authMiddleware = async (req: any, res: any, next: any) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Получение пользователя по ID
router.get('/:id', authMiddleware, async (req: any, res) => {
  try {
    const userId = parseInt(req.params.id);
    const currentUser = req.user;

    // Проверка прав: админ или сам пользователь
    if (currentUser.role !== 'admin' && currentUser.userId !== userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        fio: true,
        birthDate: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get user' });
  }
});

// Получение списка пользователей (только для админа)
router.get('/', authMiddleware, async (req: any, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied. Admin only.' });
    }

    const users = await prisma.user.findMany({
      select: {
        id: true,
        fio: true,
        birthDate: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get users' });
  }
});

// Блокировка/разблокировка пользователя
router.patch('/:id/block', authMiddleware, async (req: any, res) => {
  try {
    const userId = parseInt(req.params.id);
    const currentUser = req.user;
    const { isActive } = req.body;

    // Проверка прав: админ или сам пользователь
    if (currentUser.role !== 'admin' && currentUser.userId !== userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Админ может блокировать любого, пользователь может только сам себя
    if (currentUser.role !== 'admin' && currentUser.userId === userId && isActive === true) {
      return res.status(403).json({ error: 'Only admin can unblock users' });
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: { isActive },
      select: {
        id: true,
        fio: true,
        email: true,
        role: true,
        isActive: true,
      },
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user status' });
  }
});

export default router;