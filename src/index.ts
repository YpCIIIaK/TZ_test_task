import express from 'express';
import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import prisma from './prisma';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Роуты
app.use('/auth', authRoutes);
app.use('/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export { prisma };