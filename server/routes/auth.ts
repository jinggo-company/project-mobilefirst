import express from 'express';
import { z } from 'zod';

const router = express.Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password, username]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 8
 *               username:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Invalid input or user already exists
 */
router.post('/register', (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    username: z.string().min(2).max(30),
  });

  try {
    const data = schema.parse(req.body);
    // TODO: implement actual registration with Prisma + password hashing
    res.status(201).json({
      message: 'Registration successful',
      user: { id: 'mock-id', email: data.email, username: data.username },
    });
  } catch (error) {
    res.status(400).json({ error: 'Invalid registration data' });
  }
});

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login with email and password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string(),
  });

  try {
    const data = schema.parse(req.body);
    // TODO: implement actual login with JWT
    res.json({
      message: 'Login successful',
      token: 'mock-jwt-token',
    });
  } catch (error) {
    res.status(400).json({ error: 'Invalid login data' });
  }
});

export { router as authRoutes };
