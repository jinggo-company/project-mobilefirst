import swaggerJsdoc from 'swagger-jsdoc'

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'MobileFirst API',
      version: '1.0.0',
      description: 'MobileFirst 移动端应用后端 API — Swagger 文档',
    },
    servers: [{ url: 'http://localhost:3001', description: '本地开发服务器' }],
  },
  apis: ['./server/routes/*.ts'],
})
