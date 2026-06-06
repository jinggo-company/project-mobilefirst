import { Router, Request, Response } from 'express'

const router = Router()

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     summary: 获取用户列表
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: 用户列表
 */
router.get('/', (_req: Request, res: Response) => {
  res.json({ users: [], total: 0 })
})

/**
 * @swagger
 * /api/v1/users/{id}:
 *   get:
 *     summary: 获取用户详情
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: 用户详情
 */
router.get('/:id', (req: Request, res: Response) => {
  res.json({ id: req.params.id, name: '示例用户', phone: '138****0000' })
})

export default router
