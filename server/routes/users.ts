import express from 'express';
import { z } from 'zod';

const router = express.Router();

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users (admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   email:
 *                     type: string
 *                   username:
 *                     type: string
 *       401:
 *         description: Unauthorized
 */
router.get('/', (_req, res) => {
  // TODO: implement with Prisma query
  res.json({ users: [] });
});

/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Get current user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user profile
 *       401:
 *         description: Unauthorized
 */
router.get('/me', (_req, res) => {
  // TODO: implement with auth middleware + Prisma
  res.json({ user: { id: 'mock-id', email: 'user@example.com', username: 'demo' } });
});

/**
 * @swagger
 * /api/users/me:
 *   put:
 *     summary: Update current user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *     responses:
 *       200:
 *         description: Profile updated
 */
router.put('/me', (req, res) => {
  const schema = z.object({
    username: z.string().min(2).max(30).optional(),
  });

  try {
    const data = schema.parse(req.body);
    // TODO: implement with Prisma update
    res.json({ message: 'Profile updated', user: data });
  } catch (error) {
    res.status(400).json({ error: 'Invalid update data' });
  }
});

export { router as userRoutes };
