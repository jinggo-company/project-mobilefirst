/**
 * @swagger
 * openapi: 3.0.0
 * info:
 *   title: MobileFirst SaaS API
 *   description: 面向中国开发者的跨平台移动应用启动模板 REST API
 *   version: 1.0.0
 *   contact:
 *     name: MobileFirst Team
 *     url: https://github.com/jinggo-company/project-mobilefirst
 * servers:
 *   - url: http://localhost:3000
 *     description: Local development server
 */

import swaggerJSDoc from 'swagger-jsdoc';

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'MobileFirst SaaS API',
      version: '1.0.0',
      description: '面向中国开发者的跨平台移动应用启动模板 REST API',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local development server',
      },
    ],
  },
  apis: ['./server/routes/*.ts', './server/index.ts'],
};

export const swaggerSpec = swaggerJSDoc(swaggerOptions);
